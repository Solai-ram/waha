"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTraceparent = generateTraceparent;
exports.extractOrCreateTraceparent = extractOrCreateTraceparent;
exports.injectTraceparent = injectTraceparent;
const crypto = require("node:crypto");
function generateTraceparent() {
    const version = '00';
    const traceId = crypto.randomBytes(16).toString('hex');
    const spanId = crypto.randomBytes(8).toString('hex');
    const flags = '01';
    return `${version}-${traceId}-${spanId}-${flags}`;
}
function extractOrCreateTraceparent(headers) {
    if (!headers) {
        return generateTraceparent();
    }
    const existing = headers['traceparent'] || headers['Traceparent'] || headers['TRACEPARENT'];
    if (existing && typeof existing === 'string') {
        return existing;
    }
    return generateTraceparent();
}
function injectTraceparent(headers, traceparent) {
    headers['traceparent'] = traceparent;
}
//# sourceMappingURL=tracing.utils.js.map