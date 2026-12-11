"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlStore = void 0;
const DataStore_1 = require("../../abc/DataStore");
const PsqlConnectionConfig_1 = require("./PsqlConnectionConfig");
const knex_1 = require("knex");
const PostgreSQLKnexConfig = {
    client: 'pg',
    useNullAsDefault: true,
    pool: {
        min: 0,
        max: 10,
    },
    acquireConnectionTimeout: 120000,
};
class PsqlStore extends DataStore_1.DataStore {
    constructor(config, namespace, sessionNamespace) {
        super();
        this.config = config;
        this.namespace = namespace;
        this.sessionNamespace = sessionNamespace;
        this.main = (0, knex_1.default)(Object.assign({ connection: config }, PostgreSQLKnexConfig));
    }
    async init(sessionName) {
        if (!sessionName) {
            if (this.knex) {
                return;
            }
            const dbName = this.getMainDbName();
            await this.upsertDatabase(dbName);
            const config = (0, PsqlConnectionConfig_1.changeDatabasePsql)(this.config, dbName);
            (0, PsqlConnectionConfig_1.addSuffix)(config, 'Sessions');
            this.knex = (0, knex_1.default)(Object.assign({ connection: config }, PostgreSQLKnexConfig));
        }
        else {
            const dbName = this.getSessionDbName(sessionName);
            await this.upsertDatabase(dbName);
        }
    }
    async upsertDatabase(name) {
        const exists = await this.databaseExists(name);
        if (exists) {
            return;
        }
        await this.createDatabase(name);
    }
    async databaseExists(databaseName) {
        const result = await this.main
            .select(1)
            .from('pg_database')
            .where('datname', databaseName);
        return result.length > 0;
    }
    async createDatabase(databaseName) {
        await this.main.raw(`CREATE DATABASE ??`, [databaseName]);
    }
    async removeDatabase(name) {
        const exists = await this.databaseExists(name);
        if (!exists) {
            return;
        }
        await this.main.raw(`DROP DATABASE ?? WITH (FORCE);`, [name]);
    }
    async close() {
        var _a;
        await this.main.destroy();
        await ((_a = this.knex) === null || _a === void 0 ? void 0 : _a.destroy());
    }
    getMainDbName() {
        return `waha_${this.namespace}`;
    }
    getSessionDbName(name) {
        const slug = name.toLowerCase().replace(/[^a-z0-9-]/g, '_');
        return `waha_${this.sessionNamespace}_${slug}`;
    }
    async removeDbForSession(name) {
        const dbname = this.getSessionDbName(name);
        await this.removeDatabase(dbname);
    }
    getSessionDbURL(name) {
        const dbname = this.getSessionDbName(name);
        const config = (0, PsqlConnectionConfig_1.changeDatabasePsql)(this.config, dbname);
        return (0, PsqlConnectionConfig_1.stringifyPsql)(config);
    }
    buildSessionKnex(name, suffix) {
        const dbName = this.getSessionDbName(name);
        const config = (0, PsqlConnectionConfig_1.changeDatabasePsql)(this.config, dbName);
        (0, PsqlConnectionConfig_1.addSuffix)(config, suffix);
        return (0, knex_1.default)(Object.assign({ connection: config }, PostgreSQLKnexConfig));
    }
    getWAHADatabase() {
        if (!this.knex) {
            throw new Error('Knex is not initialized, call LocalStore.init() first');
        }
        return this.knex;
    }
}
exports.PsqlStore = PsqlStore;
//# sourceMappingURL=PsqlStore.js.map