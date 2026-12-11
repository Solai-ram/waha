"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaManager = void 0;
const mime = require('mime-types');
const promiseRetry = require('promise-retry');
function ext(mimetype) {
    const extension = mime.extension(mimetype);
    if (mimetype == 'application/was' && !extension) {
        return 'zip';
    }
    return extension;
}
class MediaManager {
    constructor(sessionName, storage, log) {
        this.sessionName = sessionName;
        this.storage = storage;
        this.log = log;
        this.RETRY_OPTIONS = {
            retries: 5,
            minTimeout: 1000,
            maxTimeout: 3000,
        };
    }
    shouldProcessMimetype(mimetypes, mimetype) {
        if (!mimetypes || mimetypes.length === 0) {
            return true;
        }
        return mimetypes.some((type) => mimetype.startsWith(type));
    }
    async processMediaInternal(processor, message) {
        const messageId = processor.getMessageId(message);
        const chatId = processor.getChatId(message);
        let mimetype = processor.getMimetype(message);
        let filename = processor.getFilename(message);
        const mediaData = {
            session: this.sessionName,
            message: {
                id: messageId,
                chatId: chatId,
            },
            file: {
                extension: ext(mimetype),
                filename: filename,
                mimetype: mimetype,
            },
        };
        const exists = await this.withRetry('Checking media', () => this.exists(mediaData));
        if (!exists) {
            this.log.info(`The message ${messageId} has media, downloading it...`);
            const content = await this.withRetry('Fetching media', () => this.fetchMedia(message, processor));
            if (content.mimetype) {
                mimetype = content.mimetype;
            }
            if (content.filename) {
                filename = content.filename;
            }
            mediaData.file = {
                extension: ext(mimetype),
                filename: filename,
                mimetype: mimetype,
            };
            await this.withRetry('Saving media', () => this.saveMedia(content.buffer, mediaData));
            this.log.info(`The media from '${messageId}' has been saved.`);
        }
        const data = await this.withRetry('Getting media URL', () => this.getStorageData(mediaData));
        return Object.assign(Object.assign({}, data), { mimetype: mimetype, filename: filename });
    }
    async processMedia(processor, message, options) {
        let messageId;
        try {
            messageId = processor.getMessageId(message);
            if (!processor.hasMedia(message)) {
                return null;
            }
        }
        catch (error) {
            this.log.error(error, `Error checking if message has media for message '${messageId}'`);
            return null;
        }
        let media = {
            url: null,
            filename: null,
            mimetype: null,
        };
        try {
            media.filename = processor.getFilename(message);
            media.mimetype = processor.getMimetype(message);
            if (!options.download) {
                return media;
            }
            if (!this.shouldProcessMimetype(options.mimetypes, media.mimetype)) {
                this.log.info(`The message '${messageId}' has '${media.mimetype}' mimetype media, skip it.`);
                return media;
            }
            const data = await this.processMediaInternal(processor, message);
            media = Object.assign(Object.assign({}, media), data);
        }
        catch (err) {
            this.log.error(err, `Error processing media for message '${messageId}'`);
            media.error = err;
            media.error.details = `${err.stack}`;
        }
        return media;
    }
    async fetchMedia(message, processor) {
        const messageId = processor.getMessageId(message);
        this.log.debug(`Fetching media from WhatsApp message '${messageId}'...`);
        const content = await processor.getMediaContent(message);
        if (!(content === null || content === void 0 ? void 0 : content.buffer)) {
            throw new Error(`Message '${messageId}' has no media, but it has media flag in the engine`);
        }
        return content;
    }
    async saveMedia(buffer, mediaData) {
        this.log.debug(`Saving media from WhatsApp the message '${mediaData.message.id}'...`);
        const result = await this.storage.save(buffer, mediaData);
        this.log.debug(`The media from '${mediaData.message.id}' has been saved.`);
        return result;
    }
    async getStorageData(mediaData) {
        return await this.storage.getStorageData(mediaData);
    }
    async exists(mediaData) {
        this.log.trace(`Checking if media exists for message '${mediaData.message.id}'...`);
        const result = await this.storage.exists(mediaData);
        this.log.trace(`Media for message '${mediaData.message.id}' exists: ${result}`);
        return result;
    }
    async withRetry(name, fn) {
        const retryOptions = this.RETRY_OPTIONS;
        try {
            return await promiseRetry((retry, number) => {
                return fn().catch((err) => {
                    if (err === null || err === void 0 ? void 0 : err.nonRetriable) {
                        throw err;
                    }
                    return retry(err);
                });
            }, retryOptions);
        }
        catch (error) {
            this.log.error(error, `Failed to execute '${name}', tried '${retryOptions.retries}' times`);
            throw error;
        }
    }
    close() {
        this.storage.close().catch((err) => {
            this.log.error(`Failed to close media storage: ${err}`);
        });
    }
}
exports.MediaManager = MediaManager;
//# sourceMappingURL=MediaManager.js.map