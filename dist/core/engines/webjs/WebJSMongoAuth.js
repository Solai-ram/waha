"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _WebJSMongoAuth_instances, _WebJSMongoAuth_deletePrevious;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebJSMongoAuth = void 0;
const utils_1 = require("@nestjs/terminus/dist/utils");
const fs = require("fs");
const mongodb_1 = require("mongodb");
const promises_1 = require("stream/promises");
class WebJSMongoAuth {
    constructor(sessionName, store, logger) {
        _WebJSMongoAuth_instances.add(this);
        this.store = store;
        this.logger = logger;
        this.sessionName = sessionName;
        this.db = this.store.getSessionDb(sessionName);
        const bucketName = this.getBucketName();
        this.bucket = new mongodb_1.GridFSBucket(this.db, {
            bucketName: bucketName,
        });
    }
    async sessionExists(options) {
        this.checkSessionName(options);
        this.logger.info('Checking if session exists...');
        const filesCollection = this.getFilesCollectionName();
        const multiDeviceCollection = this.db.collection(filesCollection);
        const hasExistingSession = await multiDeviceCollection.countDocuments();
        const result = !!hasExistingSession;
        this.logger.info(`Session exists: ${result}`);
        return result;
    }
    async save(options) {
        this.checkSessionName(options);
        this.logger.debug('Saving session...');
        const filename = this.getAuthFileName(options);
        const readStream = fs.createReadStream(filename);
        const uploadStream = this.bucket.openUploadStream(filename);
        await (0, promises_1.pipeline)(readStream, uploadStream);
        this.logger.debug('Session saved.');
        await __classPrivateFieldGet(this, _WebJSMongoAuth_instances, "m", _WebJSMongoAuth_deletePrevious).call(this, options, this.bucket);
    }
    async extract(options) {
        this.checkSessionName(options);
        this.logger.info('Extracting existing session...');
        const filename = this.getAuthFileName(options);
        const downloadStream = this.bucket.openDownloadStreamByName(filename);
        const writeStream = fs.createWriteStream(options.path);
        await (0, promises_1.pipeline)(downloadStream, writeStream);
        await (0, utils_1.sleep)(1000);
        this.logger.info('Session has been extracted.');
    }
    async delete(options) {
        this.checkSessionName(options);
        this.logger.debug('Deleting session...');
        const filename = this.getAuthFileName(options);
        const documents = await this.bucket
            .find({
            filename: filename,
        })
            .toArray();
        documents.map(async (doc) => {
            return this.bucket.delete(doc._id);
        });
        this.logger.debug('Session deleted.');
    }
    getSessionName(options) {
        const prefix = 'RemoteAuth';
        if (!options.session || options.session === prefix) {
            return 'default';
        }
        return options.session.replace(`${prefix}-`, '');
    }
    checkSessionName(options) {
        const session = this.getSessionName(options);
        if (session !== this.sessionName) {
            throw new Error(`Session name '${session}' does not match the store session name '${this.sessionName}'`);
        }
    }
    getBucketName() {
        return `auth`;
    }
    getFilesCollectionName() {
        const bucket = this.getBucketName();
        return `${bucket}.files`;
    }
    getAuthFileName(options) {
        return `${options.session}.zip`;
    }
}
exports.WebJSMongoAuth = WebJSMongoAuth;
_WebJSMongoAuth_instances = new WeakSet(), _WebJSMongoAuth_deletePrevious = async function _WebJSMongoAuth_deletePrevious(options, bucket) {
    const filename = this.getAuthFileName(options);
    const documents = await bucket
        .find({
        filename: filename,
    })
        .toArray();
    if (documents.length > 1) {
        this.logger.debug('Deleting old auth files...');
        const oldDocuments = documents.slice();
        oldDocuments.sort((a, b) => {
            return a.uploadDate - b.uploadDate;
        });
        const keepDocument = oldDocuments.pop();
        this.logger.debug(`Keeping document - '${keepDocument.uploadDate}', '${keepDocument._id}'`);
        oldDocuments.map((document) => {
            this.logger.debug(`Deleting document - '${document.uploadDate}', '${document._id}'`);
            return bucket.delete(document._id);
        });
    }
};
//# sourceMappingURL=WebJSMongoAuth.js.map