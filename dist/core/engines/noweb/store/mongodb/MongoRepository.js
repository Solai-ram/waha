"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoRepository = void 0;
const utils_1 = require("../../utils");
const Paginator_1 = require("../../../../../utils/Paginator");
const esm_1 = require("../../../../../vendor/esm");
class MongoRepository {
    static replace(data) {
        return JSON.parse(JSON.stringify(data, esm_1.default.b.BufferJSON.replacer));
    }
    static revive(row) {
        if (!row) {
            return null;
        }
        return JSON.parse(JSON.stringify(row.data), esm_1.default.b.BufferJSON.reviver);
    }
    constructor(db, schema, metadata = null) {
        this.UPSERT_BATCH_SIZE = 1000;
        this.collection = db.collection(schema.name);
        this.columns = schema.columns;
        this.metadata = metadata || new Map();
    }
    async getAll(pagination) {
        let query = this.collection.find();
        query = this.pagination(query, pagination);
        const rows = await query.toArray();
        return rows.map(MongoRepository.revive);
    }
    async getCount() {
        return await this.collection.countDocuments();
    }
    async getAllBy(filters) {
        const rows = await this.collection.find(filters).toArray();
        return rows.map(MongoRepository.revive);
    }
    async getAllByIds(ids) {
        const entitiesMap = await this.getEntitiesByIds(ids);
        return Array.from(entitiesMap.values()).filter((entity) => entity !== null);
    }
    async getEntitiesByIds(ids) {
        if (ids.length === 0) {
            return new Map();
        }
        const rows = await this.collection.find({ id: { $in: ids } }).toArray();
        const entitiesMap = new Map();
        for (const id of ids) {
            entitiesMap.set(id, null);
        }
        for (const row of rows) {
            const entity = MongoRepository.revive(row);
            if (entity && row.id) {
                entitiesMap.set(row.id, entity);
            }
        }
        return entitiesMap;
    }
    async getBy(filters) {
        return await this.collection.findOne(filters).then(MongoRepository.revive);
    }
    dump(entity) {
        const raw = (0, utils_1.convertProtobufToPlainObject)(entity);
        (0, utils_1.replaceLongsWithNumber)(raw);
        const data = {};
        for (const field of this.columns) {
            const fn = this.metadata.get(field.fieldName);
            if (fn) {
                data[field.fieldName] = fn(raw);
            }
            else if (field.fieldName == 'data') {
                data['data'] = MongoRepository.replace(raw);
            }
            else {
                data[field.fieldName] = raw[field.fieldName];
            }
        }
        return data;
    }
    save(entity) {
        return this.upsertOne(entity);
    }
    async getById(id) {
        return this.getBy({ id: id });
    }
    async upsertOne(entity) {
        const row = this.dump(entity);
        await this.collection.replaceOne({ id: row.id }, row, { upsert: true });
    }
    async upsertMany(entities) {
        if (entities.length === 0) {
            return;
        }
        const batchSize = this.UPSERT_BATCH_SIZE;
        for (let i = 0; i < entities.length; i += batchSize) {
            const batch = entities.slice(i, i + batchSize);
            await this.upsertBatch(batch);
        }
    }
    async upsertBatch(entities) {
        const bulk = this.collection.initializeUnorderedBulkOp();
        for (const entity of entities) {
            const row = this.dump(entity);
            bulk.find({ id: row.id }).upsert().replaceOne(row);
        }
        await bulk.execute();
    }
    async deleteBy(filters) {
        await this.collection.deleteMany(filters);
    }
    async deleteAll() {
        await this.deleteBy({});
    }
    async deleteById(id) {
        await this.deleteBy({ id: id });
    }
    pagination(query, pagination) {
        if (pagination === null || pagination === void 0 ? void 0 : pagination.sortBy) {
            const column = this.columns.find((column) => column.fieldName === pagination.sortBy);
            if (!column) {
                pagination.sortBy = `data.${pagination.sortBy}`;
            }
        }
        const paginator = new Paginator_1.MongoPaginator(pagination);
        return paginator.apply(query);
    }
}
exports.MongoRepository = MongoRepository;
//# sourceMappingURL=MongoRepository.js.map