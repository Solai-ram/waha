"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamZipper = void 0;
let AdmZip;
let archiver;
const fs = require("fs");
try {
    AdmZip = require('adm-zip');
    archiver = require('archiver');
}
catch (_a) {
    AdmZip = undefined;
    archiver = undefined;
}
class StreamZipper {
    constructor() {
        if (!archiver && !AdmZip)
            throw new Error('Optional Dependencies [archiver] are required to use RemoteAuth. Make sure to run npm install correctly and remove the --no-optional flag');
    }
    compress(path, archivePath) {
        const archive = archiver('zip');
        const stream = fs.createWriteStream(archivePath);
        return new Promise((resolve, reject) => {
            archive
                .directory(path, false)
                .on('error', (err) => reject(err))
                .pipe(stream);
            stream.on('close', () => resolve(null));
            archive.finalize();
        });
    }
    async uncompress(archivePath, path) {
        const zip = new AdmZip(archivePath);
        await new Promise((resolve, reject) => {
            zip.extractAllToAsync(path, false, false, (err) => {
                if (err) {
                    reject(err);
                }
                else {
                    resolve(null);
                }
            });
        });
    }
}
exports.StreamZipper = StreamZipper;
//# sourceMappingURL=StreamZipper.js.map