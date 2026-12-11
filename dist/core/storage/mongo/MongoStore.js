"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoStore = void 0;
const DataStore_1 = require("../../../core/abc/DataStore");
class MongoStore extends DataStore_1.DataStore {
    constructor(mongo, namespace, sessionNamespace) {
        super();
        if (!mongo)
            throw new Error('A valid MongoClient instance is required for MongoStore.');
        this.mongo = mongo;
        this.namespace = namespace;
        this.sessionNamespace = sessionNamespace;
    }
    getMainDbName() {
        return `waha_${this.namespace}`;
    }
    getSessionDbName(name) {
        const slug = name.toLowerCase().replace(/[^a-z0-9-]/g, '_');
        return `waha_${this.sessionNamespace}_${slug}`;
    }
    getMainDb() {
        return this.mongo.db(this.getMainDbName());
    }
    getSessionDb(name) {
        return this.mongo.db(this.getSessionDbName(name));
    }
    command(command) {
        return this.mongo.db().admin().command(command);
    }
    async init(sessionName) {
        if (!sessionName) {
            const collection = this.getMainDb().collection('sessions');
            await collection.createIndex({ name: 1 }, { unique: true });
        }
    }
    async close() {
        var _a;
        await ((_a = this.mongo) === null || _a === void 0 ? void 0 : _a.close());
    }
    getWAHADatabase() {
        throw new Error('MongoDB is deprecated and will not have all WAHA features. Consider switching to PostgreSQL');
    }
}
exports.MongoStore = MongoStore;
//# sourceMappingURL=MongoStore.js.map