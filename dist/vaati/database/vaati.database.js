"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiDatabaseService = void 0;
exports.hashApiKey = hashApiKey;
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const common_1 = require("@nestjs/common");
const PsqlConnectionConfig_1 = require("../../core/storage/psql/PsqlConnectionConfig");
const vaati_config_1 = require("../config/vaati.config");
const schema_1 = require("./schema");
const vaati_types_1 = require("../types/vaati.types");
const knex_1 = require("knex");
const nestjs_pino_1 = require("nestjs-pino");
function hashApiKey(key) {
    return crypto.createHash('sha256').update(key).digest('hex');
}
let VaatiDatabaseService = class VaatiDatabaseService {
    constructor(config, logger) {
        this.config = config;
        this.logger = logger;
    }
    async onModuleInit() {
        if (!this.config.isEnabled) {
            this.logger.info('VAATI platform is disabled via config.');
            return;
        }
        await this.initDatabase();
        await (0, schema_1.createVaatiSchema)(this.knex);
        await this.seedDefaults();
    }
    async onModuleDestroy() {
        if (this.knex) {
            await this.knex.destroy();
            this.logger.info('VAATI database connection pool closed.');
        }
    }
    async initDatabase() {
        const dbType = this.config.databaseType;
        if (dbType === 'pg') {
            const psqlConfig = (0, PsqlConnectionConfig_1.parsePsql)(this.config.databaseUrl);
            this.logger.info({ host: psqlConfig.host, database: psqlConfig.database }, 'Connecting VAATI to PostgreSQL');
            this.knex = (0, knex_1.default)({
                client: 'pg',
                connection: {
                    host: psqlConfig.host,
                    port: psqlConfig.port,
                    user: psqlConfig.user,
                    password: psqlConfig.password,
                    database: psqlConfig.database,
                    ssl: psqlConfig.ssl,
                },
                pool: {
                    min: 2,
                    max: 10,
                },
            });
        }
        else {
            const sqlitePath = this.config.sqliteFilePath;
            const dir = path.dirname(sqlitePath);
            if (sqlitePath !== ':memory:' && !fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            this.logger.info({ sqlitePath: sqlitePath }, 'Connecting VAATI to SQLite store');
            this.knex = (0, knex_1.default)({
                client: 'better-sqlite3',
                connection: {
                    filename: sqlitePath,
                },
                useNullAsDefault: true,
            });
        }
    }
    async seedDefaults() {
        const defaultTenantId = this.config.defaultTenantId;
        const existingTenant = await this.knex('vaati_tenants')
            .where({ id: defaultTenantId })
            .first();
        if (!existingTenant) {
            await this.knex('vaati_tenants').insert({
                id: defaultTenantId,
                name: this.config.defaultTenantName,
                status: vaati_types_1.VaatiTenantStatus.ACTIVE,
                rate_limit_per_minute: this.config.rateLimitPerMinute,
                max_queues: 100,
                max_payload_bytes: this.config.maxPayloadBytes,
            });
            this.logger.info({ tenantId: defaultTenantId }, 'Seeded default VAATI tenant');
        }
        const masterKey = this.config.masterApiKey;
        const masterHash = hashApiKey(masterKey);
        const existingKey = await this.knex('vaati_api_keys')
            .where({ key_hash: masterHash })
            .first();
        if (!existingKey) {
            const keyPrefix = masterKey.slice(0, 8);
            await this.knex('vaati_api_keys').insert({
                id: 'key_master_default',
                tenant_id: defaultTenantId,
                key_hash: masterHash,
                key_prefix: keyPrefix,
                role: vaati_types_1.VaatiRole.ADMIN,
                allowed_exchanges: '["*"]',
                allowed_queues: '["*"]',
            });
            this.logger.info({ keyPrefix: keyPrefix, tenantId: defaultTenantId }, 'Seeded default VAATI master admin key');
        }
    }
};
exports.VaatiDatabaseService = VaatiDatabaseService;
exports.VaatiDatabaseService = VaatiDatabaseService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_pino_1.InjectPinoLogger)('VaatiDatabaseService')),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        nestjs_pino_1.PinoLogger])
], VaatiDatabaseService);
//# sourceMappingURL=vaati.database.js.map