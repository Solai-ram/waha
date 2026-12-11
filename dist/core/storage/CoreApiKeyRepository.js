"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreApiKeyRepository = void 0;
const exceptions_1 = require("../exceptions");
class CoreApiKeyRepository {
    async init() {
        return;
    }
    list() {
        return Promise.resolve([]);
    }
    getActiveByKey(key) {
        void key;
        return Promise.resolve(null);
    }
    getById(id) {
        void id;
        return Promise.resolve(null);
    }
    getByKey(key) {
        void key;
        return Promise.resolve(null);
    }
    async upsert(key) {
        void key;
        throw new exceptions_1.AvailableInPlusVersionAll('API key management');
    }
    async deleteById(id) {
        void id;
        throw new exceptions_1.AvailableInPlusVersionAll('API key management');
    }
    async deleteBySession(session) {
        void session;
        throw new exceptions_1.AvailableInPlusVersionAll('API key management');
    }
}
exports.CoreApiKeyRepository = CoreApiKeyRepository;
//# sourceMappingURL=CoreApiKeyRepository.js.map