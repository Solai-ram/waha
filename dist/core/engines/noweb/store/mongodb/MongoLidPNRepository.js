"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoLidPNRepository = void 0;
const MongoRepository_1 = require("./MongoRepository");
class MongoLidPNRepository extends MongoRepository_1.MongoRepository {
    saveLids(lids) {
        return this.upsertMany(lids);
    }
    getAllLids(pagination) {
        return this.getAll(pagination);
    }
    getLidsCount() {
        return this.getCount();
    }
    async findLidByPN(pn) {
        const value = await this.getBy({ pn: pn });
        return (value === null || value === void 0 ? void 0 : value.id) || null;
    }
    async findPNByLid(lid) {
        const value = await this.getBy({ id: lid });
        return (value === null || value === void 0 ? void 0 : value.pn) || null;
    }
}
exports.MongoLidPNRepository = MongoLidPNRepository;
//# sourceMappingURL=MongoLidPNRepository.js.map