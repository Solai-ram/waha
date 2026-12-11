"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LottieMediaProcessorWrapper = void 0;
const lottie_converter_1 = require("../utils/lottie-converter");
const LOTTIE_MIMETYPE = 'application/was';
class LottieMediaProcessorWrapper {
    constructor(inner, logger) {
        this.inner = inner;
        this.logger = logger;
    }
    hasMedia(msg) {
        return this.inner.hasMedia(msg);
    }
    getChatId(msg) {
        return this.inner.getChatId(msg);
    }
    getMessageId(msg) {
        return this.inner.getMessageId(msg);
    }
    getMimetype(msg) {
        const mime = this.inner.getMimetype(msg);
        return mime === LOTTIE_MIMETYPE ? 'image/webp' : mime;
    }
    getFilename(msg) {
        if (this.inner.getMimetype(msg) !== LOTTIE_MIMETYPE) {
            return this.inner.getFilename(msg);
        }
        return `${this.inner.getMessageId(msg)}.webp`;
    }
    async getMediaContent(msg) {
        var _a;
        const content = await this.inner.getMediaContent(msg);
        if (!((_a = content === null || content === void 0 ? void 0 : content.buffer) === null || _a === void 0 ? void 0 : _a.length)) {
            return null;
        }
        if (this.inner.getMimetype(msg) !== LOTTIE_MIMETYPE) {
            return content;
        }
        const buffer = content.buffer;
        const id = this.inner.getMessageId(msg);
        this.logger.info(`Converting Lottie sticker '${id}' to WebP (input ${buffer.length} bytes)...`);
        try {
            const webp = await (0, lottie_converter_1.convertLottieZipToWebp)(buffer);
            this.logger.info(`Lottie sticker '${id}' converted to WebP (${webp.byteLength} bytes)`);
            return { buffer: webp };
        }
        catch (err) {
            this.logger.error({ err: err }, `Lottie conversion failed for '${id}', saving the original archive instead`);
            return {
                buffer: buffer,
                mimetype: LOTTIE_MIMETYPE,
                filename: `${id}.zip`,
            };
        }
    }
}
exports.LottieMediaProcessorWrapper = LottieMediaProcessorWrapper;
//# sourceMappingURL=LottieMediaProcessorWrapper.js.map