"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.killProcessesByPatterns = killProcessesByPatterns;
const child_process_1 = require("child_process");
const fs = require("fs");
async function killProcessesByPatterns(patterns, signal = 'SIGKILL', logger) {
    try {
        const pids = findMatchingPids(patterns);
        for (const pid of pids) {
            try {
                killProcess(pid, signal);
                logger === null || logger === void 0 ? void 0 : logger.debug({ pid: pid, patterns: patterns, signal: signal }, 'Sent signal to process');
            }
            catch (err) {
                logger === null || logger === void 0 ? void 0 : logger.debug({ pid: pid, err: err }, 'Failed to send signal to process');
            }
        }
    }
    catch (err) {
        logger === null || logger === void 0 ? void 0 : logger.debug({ err: err }, 'Error while killing processes');
    }
}
function killProcess(pid, signal) {
    if (process.platform === 'win32') {
        (0, child_process_1.execSync)(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
    }
    else {
        process.kill(pid, signal);
    }
}
function matchesAll(cmdline, patterns) {
    return patterns.every((p) => cmdline.includes(p));
}
function findMatchingPids(patterns) {
    switch (process.platform) {
        case 'linux':
            return findMatchingPidsLinux(patterns);
        case 'darwin':
            return findMatchingPidsDarwin(patterns);
        case 'win32':
            return findMatchingPidsWindows(patterns);
        default:
            return [];
    }
}
function findMatchingPidsLinux(patterns) {
    const pids = [];
    let entries;
    try {
        entries = fs.readdirSync('/proc');
    }
    catch (_a) {
        return pids;
    }
    for (const entry of entries) {
        const pid = parseInt(entry, 10);
        if (isNaN(pid))
            continue;
        try {
            const cmdline = fs
                .readFileSync(`/proc/${pid}/cmdline`, 'latin1')
                .split('\0')
                .join(' ');
            if (matchesAll(cmdline, patterns)) {
                pids.push(pid);
            }
        }
        catch (_b) {
        }
    }
    return pids;
}
function findMatchingPidsDarwin(patterns) {
    const pids = [];
    try {
        const output = (0, child_process_1.execSync)('ps -eo pid= -o args=', { encoding: 'utf8' });
        for (const line of output.split('\n')) {
            const trimmed = line.trim();
            if (!trimmed)
                continue;
            const space = trimmed.indexOf(' ');
            if (space === -1)
                continue;
            const pid = parseInt(trimmed.slice(0, space), 10);
            const cmdline = trimmed.slice(space + 1);
            if (!isNaN(pid) && matchesAll(cmdline, patterns)) {
                pids.push(pid);
            }
        }
    }
    catch (_a) {
    }
    return pids;
}
function findMatchingPidsWindows(patterns) {
    const pids = [];
    try {
        const script = 'Get-CimInstance Win32_Process | ForEach-Object { ($_.ProcessId).ToString() + " " + $_.CommandLine }';
        const encoded = Buffer.from(script, 'utf16le').toString('base64');
        const output = (0, child_process_1.execSync)(`powershell -NoProfile -EncodedCommand ${encoded}`, {
            encoding: 'utf8',
        });
        for (const line of output.split('\n')) {
            const trimmed = line.trim();
            if (!trimmed)
                continue;
            const space = trimmed.indexOf(' ');
            if (space === -1)
                continue;
            const pid = parseInt(trimmed.slice(0, space), 10);
            const cmdline = trimmed.slice(space + 1);
            if (!isNaN(pid) && matchesAll(cmdline, patterns)) {
                pids.push(pid);
            }
        }
    }
    catch (_a) {
    }
    return pids;
}
//# sourceMappingURL=processes.js.map