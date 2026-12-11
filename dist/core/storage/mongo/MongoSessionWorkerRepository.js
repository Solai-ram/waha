"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoSessionWorkerRepository = void 0;
class MongoSessionWorkerRepository {
    constructor(store) {
        this.collection = store.getMainDb().collection('session_worker');
    }
    async assign(session, worker) {
        await this.collection.replaceOne({ id: session }, { worker: worker, id: session }, { upsert: true });
    }
    async unassign(session, worker) {
        await this.collection.deleteMany({ id: session, worker: worker });
    }
    async remove(session) {
        await this.collection.deleteMany({ id: session });
    }
    async getAll() {
        return await this.collection.find().toArray();
    }
    async getSessionsByWorker(worker) {
        const data = await this.collection.find({ worker: worker }).toArray();
        return data.map((d) => d.id);
    }
    async init() {
        await this.collection.createIndex({ worker: 1 });
    }
}
exports.MongoSessionWorkerRepository = MongoSessionWorkerRepository;
//# sourceMappingURL=MongoSessionWorkerRepository.js.map