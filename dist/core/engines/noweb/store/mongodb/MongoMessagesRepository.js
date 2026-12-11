"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoMessagesRepository = void 0;
const session_noweb_core_1 = require("../../session.noweb.core");
const acks_1 = require("../../../../utils/acks");
const MongoRepository_1 = require("./MongoRepository");
class MongoMessagesRepository extends MongoRepository_1.MongoRepository {
    upsert(messages) {
        return this.upsertMany(messages);
    }
    async getAllByJid(jid, filter, pagination, merge) {
        const query = {};
        if (jid !== session_noweb_core_1.ALL_JID) {
            query['jid'] = jid;
        }
        if (filter['filter.timestamp.lte'] != null ||
            filter['filter.timestamp.gte'] != null) {
            const filters = {};
            if (filter['filter.timestamp.lte'] != null) {
                filters['$lte'] = filter['filter.timestamp.lte'];
            }
            if (filter['filter.timestamp.gte'] != null) {
                filters['$gte'] = filter['filter.timestamp.gte'];
            }
            query['messageTimestamp'] = filters;
        }
        if (filter['filter.fromMe'] != null) {
            query['data.key.fromMe'] = filter['filter.fromMe'];
        }
        if (filter['filter.ack'] != null) {
            const status = (0, acks_1.AckToStatus)(filter['filter.ack']);
            query['data.status'] = status;
        }
        let cursor = this.collection.find(query);
        cursor = this.pagination(cursor, pagination);
        const rows = await cursor.toArray();
        return rows.map(MongoRepository_1.MongoRepository.revive);
    }
    async getByJidById(jid, id, merge) {
        if (jid === session_noweb_core_1.ALL_JID) {
            return this.getBy({ id: id });
        }
        return this.getBy({ jid: jid, id: id });
    }
    async updateByJidAndId(jid, id, update) {
        const entity = await this.getByJidById(jid, id);
        if (!entity) {
            return false;
        }
        Object.assign(entity, update);
        await this.upsertOne(entity);
    }
    async deleteByJidByIds(jid, ids) {
        await this.collection.deleteMany({ jid: jid, id: { $in: ids } });
    }
    deleteAllByJid(jid) {
        return this.deleteBy({ jid: jid });
    }
}
exports.MongoMessagesRepository = MongoMessagesRepository;
//# sourceMappingURL=MongoMessagesRepository.js.map