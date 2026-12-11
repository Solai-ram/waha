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
exports.TenantRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
const vaati_types_1 = require("../types/vaati.types");
let TenantRepository = class TenantRepository {
    constructor(db) {
        this.db = db;
    }
    async findById(id) {
        const row = await this.db.knex('vaati_tenants').where({ id: id }).first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findAll() {
        const rows = await this.db.knex('vaati_tenants').select('*').orderBy('created_at', 'desc');
        return rows.map((row) => this.mapRow(row));
    }
    async create(tenant) {
        var _a, _b, _c, _d;
        const now = new Date();
        await this.db.knex('vaati_tenants').insert({
            id: tenant.id,
            name: tenant.name,
            status: (_a = tenant.status) !== null && _a !== void 0 ? _a : vaati_types_1.VaatiTenantStatus.ACTIVE,
            rate_limit_per_minute: (_b = tenant.rateLimitPerMinute) !== null && _b !== void 0 ? _b : 6000,
            max_queues: (_c = tenant.maxQueues) !== null && _c !== void 0 ? _c : 100,
            max_payload_bytes: (_d = tenant.maxPayloadBytes) !== null && _d !== void 0 ? _d : 10485760,
            created_at: now,
            updated_at: now,
        });
        const created = await this.findById(tenant.id);
        if (!created) {
            throw new Error(`Failed to create tenant ${tenant.id}`);
        }
        return created;
    }
    async updateStatus(id, status) {
        await this.db.knex('vaati_tenants').where({ id: id }).update({
            status: status,
            updated_at: new Date(),
        });
    }
    async updateQuotas(id, quotas) {
        const updateData = {
            updated_at: new Date(),
        };
        if (quotas.rateLimitPerMinute !== undefined) {
            updateData.rate_limit_per_minute = quotas.rateLimitPerMinute;
        }
        if (quotas.maxQueues !== undefined) {
            updateData.max_queues = quotas.maxQueues;
        }
        if (quotas.maxPayloadBytes !== undefined) {
            updateData.max_payload_bytes = quotas.maxPayloadBytes;
        }
        await this.db.knex('vaati_tenants').where({ id: id }).update(updateData);
    }
    mapRow(row) {
        return {
            id: row.id,
            name: row.name,
            status: row.status,
            rateLimitPerMinute: Number(row.rate_limit_per_minute),
            maxQueues: Number(row.max_queues),
            maxPayloadBytes: Number(row.max_payload_bytes),
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at),
        };
    }
};
exports.TenantRepository = TenantRepository;
exports.TenantRepository = TenantRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], TenantRepository);
//# sourceMappingURL=tenant.repository.js.map