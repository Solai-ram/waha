"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ffmpeg = void 0;
const tmpdir_1 = require("../../utils/tmpdir");
const child_process_1 = require("child_process");
const fs = require("fs/promises");
const path = require("path");
function IsMP3(buffer) {
    if (!Buffer.isBuffer(buffer) || buffer.length < 3)
        return false;
    const b0 = buffer[0];
    const b1 = buffer[1];
    const b2 = buffer[2];
    const isID3 = b0 === 0x49 && b1 === 0x44 && b2 === 0x33;
    const isMPEGFrame = buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0;
    return isID3 || isMPEGFrame;
}
class Command {
    constructor(command, input = null, output = null) {
        this.command = command;
        this.input = input;
        this.output = output;
        const parts = command.split(' ');
        this.bin = parts[0];
        this.args = parts.slice(1);
        this.checkArgs();
    }
    checkArgs() {
        if (this.input && !this.args.includes(this.input)) {
            throw new Error(`Invalid command "${this.command}", must contain input "${this.input}"`);
        }
        if (this.output && !this.args.includes(this.output)) {
            throw new Error(`Invalid command "${this.command}", must contain output "${this.output}"`);
        }
    }
    spawn(cwd, logger) {
        const args = this.args.slice();
        logger.debug(`Executing command: '${this.bin} ${args.join(' ')}'...`);
        return new Promise((resolve, reject) => {
            const command = (0, child_process_1.spawn)(this.bin, args, { cwd: cwd });
            command.stderr.on('data', (data) => {
                logger.debug(`${this.bin}: ${data}`);
            });
            command.on('close', (code) => {
                logger.debug(`${this.bin} exited with code ${code}`);
                if (code === 0) {
                    resolve();
                }
                else {
                    reject(new Error(`${this.bin} process exited with code ${code}. Check logs to find the reason`));
                }
            });
            command.on('error', (err) => {
                reject(new Error(`Failed to start ${this.bin} process: ${err.message}`));
            });
        });
    }
}
class CommandPipe {
    constructor(commands) {
        this.commands = commands;
    }
    get input() {
        return this.commands[0].input;
    }
    get output() {
        return this.commands[this.commands.length - 1].output;
    }
    async spawn(cwd, logger) {
        for (const cmd of this.commands) {
            if (!cmd.input) {
                new Error(`Command in pipeline is missing input file specification`);
            }
            if (!cmd.output) {
                new Error(`Command in pipeline is missing output file specification`);
            }
            await cmd.spawn(cwd, logger);
        }
    }
}
function pipeline(...commands) {
    return new CommandPipe(commands);
}
class Ffmpeg {
    constructor(session, logger) {
        this.logger = logger;
        this.VoiceCleanupMp3 = new Command('ffmpeg -hide_banner -loglevel error -nostdin -y -i input.mp3 -vn -sn -dn -map 0:a:0 -map_metadata -1 -ac 1 -ar 48000 -c:a pcm_s16le input.wav', 'input.mp3', 'input.wav');
        this.VoiceConvertToOGG = new Command('ffmpeg -hide_banner -loglevel error -nostdin -i input.wav -c:a libopus -b:a 32k -ar 48000 -ac 1 output.opus', 'input.wav', 'output.opus');
        this.VoiceCleanOpustags = new Command('opustags --in-place --delete ENCODER --delete encoder --set-vendor Recorder output.opus', 'output.opus', 'output.opus');
        this.OpustagsHelp = new Command('opustags --help');
        this.WhatsAppVideo = new Command('ffmpeg -hide_banner -loglevel error -nostdin -i input.mp4 -c:v libx264 -map 0 -pix_fmt yuv420p -vf scale=trunc(iw/2)*2:trunc(ih/2)*2 -movflags +faststart output.mp4', 'input.mp4', 'output.mp4');
        this.tmpdir = new tmpdir_1.TmpDir(logger, `waha-ffmpeg-${session}-`);
    }
    async process(cmd, content) {
        return await this.tmpdir.use(async (dir) => {
            const inputFile = path.join(dir, cmd.input);
            const outputFile = path.join(dir, cmd.output);
            await fs.writeFile(inputFile, content);
            await cmd.spawn(dir, this.logger);
            return await fs.readFile(outputFile);
        });
    }
    async voice(content) {
        if (!this.WhatsAppVoice) {
            try {
                await this.OpustagsHelp.spawn(undefined, this.logger);
                this.logger.debug('opustags found, voice messages will have metadata cleaned');
                this.WhatsAppVoice = pipeline(this.VoiceCleanupMp3, this.VoiceConvertToOGG, this.VoiceCleanOpustags);
            }
            catch (e) {
                this.logger.warn(`opustags not found, voice messages will not have metadata cleaned: ${e.message}`);
                this.WhatsAppVoice = pipeline(this.VoiceCleanupMp3, this.VoiceConvertToOGG);
            }
        }
        return this.process(this.WhatsAppVoice, content);
    }
    async video(content) {
        return this.process(this.WhatsAppVideo, content);
    }
}
exports.Ffmpeg = Ffmpeg;
//# sourceMappingURL=ffmpeg.js.map