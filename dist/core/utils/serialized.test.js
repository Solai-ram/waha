"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serialized_1 = require("./serialized");
describe('serialized helpers', () => {
    describe('GetSerializedWid', () => {
        it('returns strings and nullish values as-is', () => {
            expect((0, serialized_1.GetSerializedWid)('123@c.us')).toBe('123@c.us');
            expect((0, serialized_1.GetSerializedWid)(null)).toBeNull();
            expect((0, serialized_1.GetSerializedWid)(undefined)).toBeUndefined();
        });
        it('uses existing _serialized', () => {
            expect((0, serialized_1.GetSerializedWid)({ _serialized: '123@c.us' })).toBe('123@c.us');
        });
        it('ignores the minified $1 property and reconstructs from keys', () => {
            const wid = { $1: 'ignored', user: '123', server: 'c.us' };
            expect((0, serialized_1.GetSerializedWid)(wid)).toBe('123@c.us');
            expect(wid._serialized).toBe('123@c.us');
        });
        it('reconstructs from user/server and caches', () => {
            const wid = { user: '123', server: 'c.us' };
            expect((0, serialized_1.GetSerializedWid)(wid)).toBe('123@c.us');
            expect(wid._serialized).toBe('123@c.us');
        });
        it('reconstructs a group wid', () => {
            expect((0, serialized_1.GetSerializedWid)({ user: '123-456', server: 'g.us' })).toBe('123-456@g.us');
        });
        it('appends the device when present and truthy', () => {
            expect((0, serialized_1.GetSerializedWid)({ user: '123', server: 'c.us', device: 7 })).toBe('123:7@c.us');
            expect((0, serialized_1.GetSerializedWid)({ user: '123', server: 'c.us', device: 0 })).toBe('123@c.us');
        });
        it('handles the special "call" wid', () => {
            expect((0, serialized_1.GetSerializedWid)({ user: 'call', server: 'call' })).toBe('call');
        });
        it('returns null when it cannot reconstruct (no keys, only $1)', () => {
            expect((0, serialized_1.GetSerializedWid)({ foo: 'bar' })).toBeNull();
            expect((0, serialized_1.GetSerializedWid)({ $1: '123@c.us' })).toBeNull();
        });
    });
    describe('GetSerializedMsgKey', () => {
        it('reconstructs fromMe_remote_id and caches', () => {
            const key = {
                fromMe: true,
                remote: { _serialized: '123@c.us' },
                id: 'AAA',
            };
            expect((0, serialized_1.GetSerializedMsgKey)(key)).toBe('true_123@c.us_AAA');
            expect(key._serialized).toBe('true_123@c.us_AAA');
        });
        it('reconstructs a remote wid that only has component keys', () => {
            const key = {
                fromMe: false,
                remote: { user: '123', server: 'c.us' },
                id: 'AAA',
            };
            expect((0, serialized_1.GetSerializedMsgKey)(key)).toBe('false_123@c.us_AAA');
        });
        it('appends the participant', () => {
            const key = {
                fromMe: false,
                remote: { _serialized: '123-456@g.us' },
                id: 'AAA',
                participant: { _serialized: '789@c.us' },
            };
            expect((0, serialized_1.GetSerializedMsgKey)(key)).toBe('false_123-456@g.us_AAA_789@c.us');
        });
        it('appends self before participant', () => {
            const key = {
                fromMe: true,
                remote: { _serialized: '123@c.us' },
                id: 'AAA',
                self: 'out',
                participant: { _serialized: '789@c.us' },
            };
            expect((0, serialized_1.GetSerializedMsgKey)(key)).toBe('true_123@c.us_AAA_out_789@c.us');
        });
        it('ignores $1 and reconstructs from keys', () => {
            const key = {
                $1: 'ignored',
                fromMe: true,
                remote: { _serialized: '999@c.us' },
                id: 'BBB',
            };
            expect((0, serialized_1.GetSerializedMsgKey)(key)).toBe('true_999@c.us_BBB');
        });
    });
    describe('GetSerialized (dispatcher)', () => {
        it('dispatches wid shapes', () => {
            expect((0, serialized_1.GetSerialized)({ user: '123', server: 'c.us' })).toBe('123@c.us');
        });
        it('dispatches msgkey shapes', () => {
            expect((0, serialized_1.GetSerialized)({
                fromMe: true,
                remote: { user: '123', server: 'c.us' },
                id: 'AAA',
            })).toBe('true_123@c.us_AAA');
        });
        it('honours existing _serialized before dispatching', () => {
            expect((0, serialized_1.GetSerialized)({ _serialized: 'x@c.us' })).toBe('x@c.us');
        });
        it('returns null for unknown shapes', () => {
            expect((0, serialized_1.GetSerialized)({ foo: 'bar' })).toBeNull();
        });
    });
});
//# sourceMappingURL=serialized.test.js.map