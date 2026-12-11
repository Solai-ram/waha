"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tracing_utils_1 = require("./tracing.utils");
describe('W3C Tracing Utilities', () => {
    test('generates valid W3C traceparent string', () => {
        const traceparent = (0, tracing_utils_1.generateTraceparent)();
        const parts = traceparent.split('-');
        expect(parts.length).toBe(4);
        expect(parts[0]).toBe('00');
        expect(parts[1].length).toBe(32);
        expect(parts[2].length).toBe(16);
        expect(parts[3]).toBe('01');
    });
    test('extracts existing traceparent when present in headers', () => {
        const existing = '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01';
        const extracted = (0, tracing_utils_1.extractOrCreateTraceparent)({ traceparent: existing });
        expect(extracted).toBe(existing);
    });
    test('generates new traceparent when headers do not contain one', () => {
        const created = (0, tracing_utils_1.extractOrCreateTraceparent)({});
        expect(created.startsWith('00-')).toBe(true);
    });
    test('injects traceparent into headers object', () => {
        const headers = { 'content-type': 'application/json' };
        const traceparent = '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01';
        (0, tracing_utils_1.injectTraceparent)(headers, traceparent);
        expect(headers['traceparent']).toBe(traceparent);
    });
});
//# sourceMappingURL=tracing.test.js.map