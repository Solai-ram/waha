"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlMessagesRepository = void 0;
const metadata_1 = require("../metadata");
const schemas_1 = require("../schemas");
const SqlMessagesMethods_1 = require("../sql/SqlMessagesMethods");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class PsqlMessagesRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    constructor(knex, lidRepository) {
        super(knex);
        this.lidRepository = lidRepository;
    }
    get schema() {
        return schemas_1.NowebMessagesSchema;
    }
    get methods() {
        return new SqlMessagesMethods_1.SqlMessagesMethods(this, this.lidRepository);
    }
    get metadata() {
        return metadata_1.NowebMessagesMetadata;
    }
    upsert(messages) {
        return this.methods.upsert(messages);
    }
    async getAllByJid(jid, filter, pagination, merge) {
        return this.methods.getAllByJid(jid, filter, pagination, merge);
    }
    async getByJidById(jid, id, merge) {
        return this.methods.getByJidById(jid, id, merge);
    }
    async updateByJidAndId(jid, id, update) {
        return this.methods.updateByJidAndId(jid, id, update);
    }
    async deleteByJidByIds(jid, ids) {
        return this.methods.deleteByJidByIds(jid, ids);
    }
    deleteAllByJid(jid) {
        return this.methods.deleteAllByJid(jid);
    }
}
exports.PsqlMessagesRepository = PsqlMessagesRepository;
//# sourceMappingURL=PsqlMessagesRepository.js.map