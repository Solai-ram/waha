"use strict";
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WPPMongoStore = void 0;
const mongodb_1 = require("mongodb");
const promises_1 = require("stream/promises");
const stream_1 = require("stream");
const BUCKET_NAME = 'auth';
class WPPMongoStore {
    constructor(store, sessionName, logger) {
        this.logger = logger;
        this.db = store.getSessionDb(sessionName);
        this.bucket = new mongodb_1.GridFSBucket(this.db, { bucketName: BUCKET_NAME });
    }
    async sessionExists(sessionName) {
        const filename = this.getFilename(sessionName);
        const count = await this.db
            .collection(`${BUCKET_NAME}.files`)
            .countDocuments({ filename: filename });
        return count > 0;
    }
    async load(sessionName) {
        var _a, e_1, _b, _c;
        const filename = this.getFilename(sessionName);
        const files = await this.bucket.find({ filename: filename }).toArray();
        if (files.length === 0) {
            return null;
        }
        const chunks = [];
        const downloadStream = this.bucket.openDownloadStreamByName(filename);
        try {
            for (var _d = true, downloadStream_1 = __asyncValues(downloadStream), downloadStream_1_1; downloadStream_1_1 = await downloadStream_1.next(), _a = downloadStream_1_1.done, !_a; _d = true) {
                _c = downloadStream_1_1.value;
                _d = false;
                const chunk = _c;
                chunks.push(chunk);
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (!_d && !_a && (_b = downloadStream_1.return)) await _b.call(downloadStream_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return Buffer.concat(chunks);
    }
    async save(sessionName, data) {
        const filename = this.getFilename(sessionName);
        const readable = stream_1.Readable.from(data);
        const uploadStream = this.bucket.openUploadStream(filename);
        await (0, promises_1.pipeline)(readable, uploadStream);
        await this.deletePrevious(filename);
    }
    async delete(sessionName) {
        const filename = this.getFilename(sessionName);
        const files = await this.bucket.find({ filename: filename }).toArray();
        await Promise.all(files.map((f) => this.bucket.delete(f._id)));
    }
    async deletePrevious(filename) {
        const files = await this.bucket.find({ filename: filename }).toArray();
        if (files.length <= 1) {
            return;
        }
        files.sort((a, b) => a.uploadDate.getTime() - b.uploadDate.getTime());
        const toDelete = files.slice(0, files.length - 1);
        await Promise.all(toDelete.map((f) => this.bucket.delete(f._id)));
    }
    getFilename(sessionName) {
        return `${sessionName}.zip`;
    }
}
exports.WPPMongoStore = WPPMongoStore;
//# sourceMappingURL=WPPMongoStore.js.map