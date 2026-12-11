"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoSessionMeRepository = void 0;
const ISessionMeRepository_1 = require("../ISessionMeRepository");
class SessionMeInfo {
}
class MongoSessionMeRepository extends ISessionMeRepository_1.ISessionMeRepository {
    constructor(store) {
        super();
        this.collection = store.getMainDb().collection('me');
    }
    async upsertMe(sessionName, me) {
        await this.collection.replaceOne({ session: sessionName }, { me: me, session: sessionName }, { upsert: true });
    }
    async getMe(sessionName) {
        const data = await this.collection.findOne({ session: sessionName });
        return data === null || data === void 0 ? void 0 : data.me;
    }
    async getMeBySessions(sessionNames) {
        var _a;
        const result = new Map();
        const uniqueNames = Array.from(new Set(sessionNames));
        if (uniqueNames.length === 0) {
            return result;
        }
        for (const sessionName of uniqueNames) {
            result.set(sessionName, null);
        }
        const docs = await this.collection
            .find({ session: { $in: uniqueNames } })
            .toArray();
        for (const doc of docs) {
            result.set(doc.session, (_a = doc.me) !== null && _a !== void 0 ? _a : null);
        }
        return result;
    }
    async removeMe(sessionName) {
        await this.collection.deleteOne({ session: sessionName });
    }
    async init() {
        await this.collection.createIndex({ session: 1 }, { unique: true });
    }
}
exports.MongoSessionMeRepository = MongoSessionMeRepository;
//# sourceMappingURL=MongoSessionMeRepository.js.map