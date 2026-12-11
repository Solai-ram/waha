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
exports.ExchangeRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
let ExchangeRepository = class ExchangeRepository {
    constructor(db) {
        this.db = db;
    }
    async findByName(tenantId, name) {
        const row = await this.db.knex('vaati_exchanges')
            .where({ tenant_id: tenantId, name: name })
            .first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByTenant(tenantId) {
        const rows = await this.db.knex('vaati_exchanges')
            .where({ tenant_id: tenantId })
            .orderBy('name', 'asc');
        return rows.map((row) => this.mapRow(row));
    }
    async declare(data) {
        var _a, _b;
        const existing = await this.findByName(data.tenantId, data.name);
        if (existing) {
            if (existing.type !== data.type) {
                throw new Error(`Exchange ${data.name} already exists with differing type (${existing.type} vs ${data.type})`);
            }
            return existing;
        }
        const now = new Date();
        await this.db.knex('vaati_exchanges').insert({
            id: data.id,
            tenant_id: data.tenantId,
            name: data.name,
            type: data.type,
            durable: (_a = data.durable) !== null && _a !== void 0 ? _a : true,
            auto_delete: (_b = data.autoDelete) !== null && _b !== void 0 ? _b : false,
            created_at: now,
        });
        const created = await this.findByName(data.tenantId, data.name);
        if (!created) {
            throw new Error(`Failed to declare exchange ${data.name}`);
        }
        return created;
    }
    async delete(tenantId, name) {
        const count = await this.db.knex('vaati_exchanges')
            .where({ tenant_id: tenantId, name: name })
            .delete();
        return count > 0;
    }
    mapRow(row) {
        return {
            id: row.id,
            tenantId: row.tenant_id,
            name: row.name,
            type: row.type,
            durable: Boolean(row.durable),
            autoDelete: Boolean(row.auto_delete),
            createdAt: new Date(row.created_at),
        };
    }
};
exports.ExchangeRepository = ExchangeRepository;
exports.ExchangeRepository = ExchangeRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], ExchangeRepository);
//# sourceMappingURL=exchange.repository.js.map