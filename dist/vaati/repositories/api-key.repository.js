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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
let ApiKeyRepository = class ApiKeyRepository {
    constructor(db) {
        this.db = db;
    }
    async findByRawKey(rawKey) {
        const keyHash = (0, vaati_database_1.hashApiKey)(rawKey);
        const row = await this.db.knex('vaati_api_keys').where({ key_hash: keyHash }).first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findById(id) {
        const row = await this.db.knex('vaati_api_keys').where({ id: id }).first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByTenant(tenantId) {
        const rows = await this.db.knex('vaati_api_keys')
            .where({ tenant_id: tenantId })
            .orderBy('created_at', 'desc');
        return rows.map((row) => this.mapRow(row));
    }
    async create(data) {
        var _a, _b, _c;
        const keyHash = (0, vaati_database_1.hashApiKey)(data.rawKey);
        const keyPrefix = data.rawKey.slice(0, 8);
        const now = new Date();
        await this.db.knex('vaati_api_keys').insert({
            id: data.id,
            tenant_id: data.tenantId,
            key_hash: keyHash,
            key_prefix: keyPrefix,
            role: data.role,
            allowed_exchanges: JSON.stringify((_a = data.allowedExchanges) !== null && _a !== void 0 ? _a : ['*']),
            allowed_queues: JSON.stringify((_b = data.allowedQueues) !== null && _b !== void 0 ? _b : ['*']),
            expires_at: (_c = data.expiresAt) !== null && _c !== void 0 ? _c : null,
            created_at: now,
        });
        const created = await this.findById(data.id);
        if (!created) {
            throw new Error(`Failed to create API key ${data.id}`);
        }
        return { apiKey: created, rawKey: data.rawKey };
    }
    async revoke(id) {
        await this.db.knex('vaati_api_keys').where({ id: id }).delete();
    }
    mapRow(row) {
        let allowedExchanges = ['*'];
        if (row.allowed_exchanges) {
            try {
                allowedExchanges = typeof row.allowed_exchanges === 'string'
                    ? JSON.parse(row.allowed_exchanges)
                    : row.allowed_exchanges;
            }
            catch (_a) {
                allowedExchanges = ['*'];
            }
        }
        let allowedQueues = ['*'];
        if (row.allowed_queues) {
            try {
                allowedQueues = typeof row.allowed_queues === 'string'
                    ? JSON.parse(row.allowed_queues)
                    : row.allowed_queues;
            }
            catch (_b) {
                allowedQueues = ['*'];
            }
        }
        return {
            id: row.id,
            tenantId: row.tenant_id,
            keyHash: row.key_hash,
            keyPrefix: row.key_prefix,
            role: row.role,
            allowedExchanges: allowedExchanges,
            allowedQueues: allowedQueues,
            expiresAt: row.expires_at ? new Date(row.expires_at) : null,
            createdAt: new Date(row.created_at),
        };
    }
};
exports.ApiKeyRepository = ApiKeyRepository;
exports.ApiKeyRepository = ApiKeyRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], ApiKeyRepository);
//# sourceMappingURL=api-key.repository.js.map