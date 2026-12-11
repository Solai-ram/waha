"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebJSPsqlAuth = void 0;
const utils_1 = require("@nestjs/terminus/dist/utils");
const PsqlFileRepository_1 = require("../../storage/psql/PsqlFileRepository");
class WebjsFileRepository extends PsqlFileRepository_1.PsqlFileRepository {
    get tableName() {
        return 'files';
    }
}
class WebJSPsqlAuth {
    constructor(knex, logger) {
        this.knex = knex;
        this.logger = logger;
        this.repository = new WebjsFileRepository(knex, logger);
    }
    async sessionExists(options) {
        this.logger.info('Checking if session exists...');
        const filename = this.getAuthFileName(options);
        const exists = await this.repository.exists(filename);
        this.logger.info(`Session exists: ${exists}`);
        return exists;
    }
    async delete(options) {
        this.logger.debug('Deleting session...');
        const filename = this.getAuthFileName(options);
        await this.repository.delete(filename);
        this.logger.debug('Session deleted.');
    }
    async save(options) {
        this.logger.debug('Saving session...');
        const filename = this.getAuthFileName(options);
        await this.repository.saveFromFile(filename, filename);
        this.logger.debug('Session saved.');
    }
    async extract(options) {
        this.logger.debug('Extracting existing session...');
        const filename = this.getAuthFileName(options);
        const found = await this.repository.fetchToFile(filename, options.path);
        if (!found) {
            this.logger.warn('Session does not exist.');
            return;
        }
        await (0, utils_1.sleep)(1000);
        this.logger.info('Session has been extracted.');
    }
    async init() {
        await this.repository.init();
    }
    getAuthFileName(options) {
        return `${options.session}.zip`;
    }
    async close() {
        await this.knex.destroy();
    }
}
exports.WebJSPsqlAuth = WebJSPsqlAuth;
//# sourceMappingURL=WebJSPsqlAuth.js.map