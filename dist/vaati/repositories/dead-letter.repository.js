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
exports.DeadLetterRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
let DeadLetterRepository = class DeadLetterRepository {
    constructor(db) {
        this.db = db;
    }
    async findById(tenantId, id) {
        const row = await this.db.knex('vaati_dead_letters')
            .where({ tenant_id: tenantId, id: id })
            .first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByTenant(tenantId, options) {
        var _a, _b, _c;
        let query = this.db.knex('vaati_dead_letters').where({ tenant_id: tenantId });
        if (options === null || options === void 0 ? void 0 : options.queue) {
            query = query.andWhere({ original_queue: options.queue });
        }
        if ((options === null || options === void 0 ? void 0 : options.replayed) !== undefined) {
            query = query.andWhere({ replayed: options.replayed });
        }
        const countRes = await query.clone().count('* as count').first();
        const total = Number((_a = countRes === null || countRes === void 0 ? void 0 : countRes.count) !== null && _a !== void 0 ? _a : 0);
        const rows = await query
            .orderBy('created_at', 'desc')
            .limit((_b = options === null || options === void 0 ? void 0 : options.limit) !== null && _b !== void 0 ? _b : 50)
            .offset((_c = options === null || options === void 0 ? void 0 : options.offset) !== null && _c !== void 0 ? _c : 0);
        return {
            items: rows.map((row) => this.mapRow(row)),
            total: total,
        };
    }
    async create(data) {
        var _a;
        const now = new Date();
        await this.db.knex('vaati_dead_letters').insert({
            id: data.id,
            tenant_id: data.tenantId,
            message_id: data.messageId,
            original_queue: data.originalQueue,
            original_exchange: data.originalExchange,
            routing_key: data.routingKey,
            payload: JSON.stringify(data.payload),
            headers: data.headers ? JSON.stringify(data.headers) : null,
            failure_reason: data.failureReason,
            stack_trace: (_a = data.stackTrace) !== null && _a !== void 0 ? _a : null,
            redelivery_count: data.redeliveryCount,
            first_failed_at: data.firstFailedAt,
            last_failed_at: data.lastFailedAt,
            replayed: false,
            replayed_at: null,
            created_at: now,
        });
        const created = await this.findById(data.tenantId, data.id);
        if (!created) {
            throw new Error(`Failed to record dead letter ${data.id}`);
        }
        return created;
    }
    async markReplayed(tenantId, id) {
        await this.db.knex('vaati_dead_letters')
            .where({ tenant_id: tenantId, id: id })
            .update({
            replayed: true,
            replayed_at: new Date(),
        });
    }
    async delete(tenantId, id) {
        const count = await this.db.knex('vaati_dead_letters')
            .where({ tenant_id: tenantId, id: id })
            .delete();
        return count > 0;
    }
    mapRow(row) {
        let payload = row.payload;
        if (typeof payload === 'string') {
            try {
                payload = JSON.parse(payload);
            }
            catch (_a) {
            }
        }
        let headers = null;
        if (row.headers) {
            try {
                headers = typeof row.headers === 'string' ? JSON.parse(row.headers) : row.headers;
            }
            catch (_b) {
                headers = null;
            }
        }
        return {
            id: row.id,
            tenantId: row.tenant_id,
            messageId: row.message_id,
            originalQueue: row.original_queue,
            originalExchange: row.original_exchange,
            routingKey: row.routing_key,
            payload: payload,
            headers: headers,
            failureReason: row.failure_reason,
            stackTrace: row.stack_trace,
            redeliveryCount: Number(row.redelivery_count),
            firstFailedAt: new Date(row.first_failed_at),
            lastFailedAt: new Date(row.last_failed_at),
            replayed: Boolean(row.replayed),
            replayedAt: row.replayed_at ? new Date(row.replayed_at) : null,
            createdAt: new Date(row.created_at),
        };
    }
};
exports.DeadLetterRepository = DeadLetterRepository;
exports.DeadLetterRepository = DeadLetterRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], DeadLetterRepository);
//# sourceMappingURL=dead-letter.repository.js.map