"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseWaVersion = parseWaVersion;
exports.formatWaVersion = formatWaVersion;
exports.isWaVersionHigher = isWaVersionHigher;
function parseWaVersion(value) {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(value.trim());
    if (!match) {
        return null;
    }
    return [Number(match[1]), Number(match[2]), Number(match[3])];
}
function formatWaVersion(version) {
    return version.join('.');
}
function isWaVersionHigher(left, right) {
    for (let index = 0; index < 3; index++) {
        if (left[index] !== right[index]) {
            return left[index] > right[index];
        }
    }
    return false;
}
//# sourceMappingURL=waversion.js.map