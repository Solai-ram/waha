"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WPPPsqlStore = void 0;
const PsqlFileRepository_1 = require("../../storage/psql/PsqlFileRepository");
class WPPFileRepository extends PsqlFileRepository_1.PsqlFileRepository {
    get tableName() {
        return 'files';
    }
}
class WPPPsqlStore {
    constructor(knex, logger) {
        this.logger = logger;
        this.repository = new WPPFileRepository(knex, logger);
    }
    static async build(store, sessionName, logger) {
        const knex = store.buildSessionKnex(sessionName, 'Session/Auth');
        const instance = new WPPPsqlStore(knex, logger);
        await instance.init();
        return instance;
    }
    async init() {
        await this.repository.init();
    }
    async sessionExists(sessionName) {
        return this.repository.exists(this.getFilename(sessionName));
    }
    async load(sessionName) {
        const data = await this.repository.fetch(this.getFilename(sessionName));
        return data ? data.content : null;
    }
    async save(sessionName, data) {
        await this.repository.save(this.getFilename(sessionName), data);
    }
    async delete(sessionName) {
        await this.repository.delete(this.getFilename(sessionName));
    }
    getFilename(sessionName) {
        return `${sessionName}.zip`;
    }
}
exports.WPPPsqlStore = WPPPsqlStore;
//# sourceMappingURL=WPPPsqlStore.js.map