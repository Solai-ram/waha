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
exports.QueueRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
const vaati_types_1 = require("../types/vaati.types");
let QueueRepository = class QueueRepository {
    constructor(db) {
        this.db = db;
    }
    async findByName(tenantId, name) {
        const row = await this.db.knex('vaati_queues')
            .where({ tenant_id: tenantId, name: name })
            .first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByTenant(tenantId) {
        const rows = await this.db.knex('vaati_queues')
            .where({ tenant_id: tenantId })
            .orderBy('name', 'asc');
        return rows.map((row) => this.mapRow(row));
    }
    async declare(data) {
        var _a, _b, _c, _d, _e, _f, _g;
        const existing = await this.findByName(data.tenantId, data.name);
        if (existing) {
            return existing;
        }
        const now = new Date();
        await this.db.knex('vaati_queues').insert({
            id: data.id,
            tenant_id: data.tenantId,
            name: data.name,
            durable: (_a = data.durable) !== null && _a !== void 0 ? _a : true,
            priority: (_b = data.priority) !== null && _b !== void 0 ? _b : false,
            max_attempts: (_c = data.maxAttempts) !== null && _c !== void 0 ? _c : 5,
            message_ttl_ms: (_d = data.messageTtlMs) !== null && _d !== void 0 ? _d : 86400000,
            dead_letter_exchange: (_e = data.deadLetterExchange) !== null && _e !== void 0 ? _e : null,
            dead_letter_routing_key: (_f = data.deadLetterRoutingKey) !== null && _f !== void 0 ? _f : null,
            state: vaati_types_1.VaatiQueueState.ACTIVE,
            concurrency_limit: (_g = data.concurrencyLimit) !== null && _g !== void 0 ? _g : 50,
            created_at: now,
        });
        const created = await this.findByName(data.tenantId, data.name);
        if (!created) {
            throw new Error(`Failed to declare queue ${data.name}`);
        }
        return created;
    }
    async updateState(tenantId, name, state) {
        await this.db.knex('vaati_queues')
            .where({ tenant_id: tenantId, name: name })
            .update({ state: state });
    }
    async delete(tenantId, name) {
        const count = await this.db.knex('vaati_queues')
            .where({ tenant_id: tenantId, name: name })
            .delete();
        return count > 0;
    }
    mapRow(row) {
        return {
            id: row.id,
            tenantId: row.tenant_id,
            name: row.name,
            durable: Boolean(row.durable),
            priority: Boolean(row.priority),
            maxAttempts: Number(row.max_attempts),
            messageTtlMs: Number(row.message_ttl_ms),
            deadLetterExchange: row.dead_letter_exchange,
            deadLetterRoutingKey: row.dead_letter_routing_key,
            state: row.state,
            concurrencyLimit: Number(row.concurrency_limit),
            createdAt: new Date(row.created_at),
        };
    }
};
exports.QueueRepository = QueueRepository;
exports.QueueRepository = QueueRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], QueueRepository);
//# sourceMappingURL=queue.repository.js.map