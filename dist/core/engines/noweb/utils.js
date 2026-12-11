"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceLongsWithNumber = void 0;
exports.buildMessageId = buildMessageId;
exports.extractMediaContent = extractMediaContent;
exports.convertProtobufToPlainObject = convertProtobufToPlainObject;
exports.ensureNumber = ensureNumber;
const jids_1 = require("../../utils/jids");
const esm_1 = require("../../../vendor/esm");
function buildMessageId({ id, remoteJid, fromMe, participant, }) {
    const chatId = (0, jids_1.toCusFormat)(remoteJid);
    const parts = [fromMe || false, chatId, id];
    if (participant) {
        parts.push((0, jids_1.toCusFormat)(participant));
    }
    return parts.join('_');
}
function extractMediaContent(content) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
    content = esm_1.default.b.extractMessageContent(content);
    const mediaContent = (content === null || content === void 0 ? void 0 : content.documentMessage) ||
        (content === null || content === void 0 ? void 0 : content.imageMessage) ||
        (content === null || content === void 0 ? void 0 : content.videoMessage) ||
        (content === null || content === void 0 ? void 0 : content.audioMessage) ||
        (content === null || content === void 0 ? void 0 : content.ptvMessage) ||
        (content === null || content === void 0 ? void 0 : content.stickerMessage) ||
        ((_b = (_a = content === null || content === void 0 ? void 0 : content.templateMessage) === null || _a === void 0 ? void 0 : _a.hydratedTemplate) === null || _b === void 0 ? void 0 : _b.imageMessage) ||
        ((_d = (_c = content === null || content === void 0 ? void 0 : content.templateMessage) === null || _c === void 0 ? void 0 : _c.hydratedTemplate) === null || _d === void 0 ? void 0 : _d.videoMessage) ||
        ((_g = (_f = (_e = content === null || content === void 0 ? void 0 : content.templateMessage) === null || _e === void 0 ? void 0 : _e.interactiveMessageTemplate) === null || _f === void 0 ? void 0 : _f.header) === null || _g === void 0 ? void 0 : _g.imageMessage) ||
        ((_k = (_j = (_h = content === null || content === void 0 ? void 0 : content.templateMessage) === null || _h === void 0 ? void 0 : _h.interactiveMessageTemplate) === null || _j === void 0 ? void 0 : _j.header) === null || _k === void 0 ? void 0 : _k.videoMessage) ||
        ((_o = (_m = (_l = content === null || content === void 0 ? void 0 : content.templateMessage) === null || _l === void 0 ? void 0 : _l.interactiveMessageTemplate) === null || _m === void 0 ? void 0 : _m.header) === null || _o === void 0 ? void 0 : _o.documentMessage);
    if (mediaContent) {
        return mediaContent;
    }
    if ((_p = content === null || content === void 0 ? void 0 : content.associatedChildMessage) === null || _p === void 0 ? void 0 : _p.message) {
        return extractMediaContent(content.associatedChildMessage.message);
    }
    return null;
}
const replaceLongsWithNumber = (obj) => {
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            if (isObjectALong(obj[key])) {
                obj[key] = toNumber(obj[key]);
            }
            else if (typeof obj[key] === 'object' && obj[key] !== null) {
                (0, exports.replaceLongsWithNumber)(obj[key]);
            }
        }
    }
};
exports.replaceLongsWithNumber = replaceLongsWithNumber;
function convertProtobufToPlainObject(obj) {
    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }
    if (Buffer.isBuffer(obj) ||
        (obj === null || obj === void 0 ? void 0 : obj.type) == 'Buffer' ||
        obj instanceof Uint8Array) {
        return obj;
    }
    if (Array.isArray(obj) && obj.length === 0) {
        return undefined;
    }
    if (Array.isArray(obj)) {
        return obj.map((item) => convertProtobufToPlainObject(item));
    }
    const plainObject = {};
    Object.keys(obj).forEach((key) => {
        const value = obj[key];
        plainObject[key] = convertProtobufToPlainObject(value);
    });
    return Object.assign({}, plainObject);
}
const isObjectALong = (value) => {
    return (value &&
        typeof value === 'object' &&
        'low' in value &&
        'high' in value &&
        'unsigned' in value);
};
function ensureNumber(value) {
    if (!value) {
        return value;
    }
    if (typeof value === 'string') {
        return Number.parseInt(value, 10);
    }
    if (isObjectALong(value)) {
        return toNumber(value);
    }
    return value;
}
const toNumber = (longValue) => {
    const { low, high, unsigned } = longValue;
    const result = unsigned ? low >>> 0 : low + high * 0x100000000;
    return result;
};
//# sourceMappingURL=utils.js.map