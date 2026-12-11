"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlLidPNRepository = void 0;
const schemas_1 = require("../schemas");
const Sqlite3LidPNRepository_1 = require("../sqlite3/Sqlite3LidPNRepository");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class PsqlLidPNRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    constructor() {
        super(...arguments);
        this.Paginator = Sqlite3LidPNRepository_1.LidPaginator;
    }
    get schema() {
        return schemas_1.NowebLidMapSchema;
    }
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
exports.PsqlLidPNRepository = PsqlLidPNRepository;
//# sourceMappingURL=PsqLidPNRepository.js.map