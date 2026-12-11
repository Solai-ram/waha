"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const waversion_1 = require("./waversion");
describe('parseWaVersion', () => {
    it('parses a valid version', () => {
        expect((0, waversion_1.parseWaVersion)('2.3000.1043857760')).toEqual([2, 3000, 1043857760]);
    });
    it('trims whitespace', () => {
        expect((0, waversion_1.parseWaVersion)(' 2.3000.1 ')).toEqual([2, 3000, 1]);
    });
    it.each(['', '2.3000', '2.3000.1.2', '2.3000.abc', 'latest'])("returns null for invalid value '%s'", (value) => {
        expect((0, waversion_1.parseWaVersion)(value)).toBeNull();
    });
});
describe('formatWaVersion', () => {
    it('formats a version', () => {
        expect((0, waversion_1.formatWaVersion)([2, 3000, 1043857760])).toBe('2.3000.1043857760');
    });
});
describe('isWaVersionHigher', () => {
    it('compares by the last part', () => {
        expect((0, waversion_1.isWaVersionHigher)([2, 3000, 2], [2, 3000, 1])).toBe(true);
        expect((0, waversion_1.isWaVersionHigher)([2, 3000, 1], [2, 3000, 2])).toBe(false);
    });
    it('compares by the middle part first', () => {
        expect((0, waversion_1.isWaVersionHigher)([2, 3001, 1], [2, 3000, 999])).toBe(true);
        expect((0, waversion_1.isWaVersionHigher)([2, 3000, 999], [2, 3001, 1])).toBe(false);
    });
    it('returns false for equal versions', () => {
        expect((0, waversion_1.isWaVersionHigher)([2, 3000, 1], [2, 3000, 1])).toBe(false);
    });
});
//# sourceMappingURL=waversion.test.js.map