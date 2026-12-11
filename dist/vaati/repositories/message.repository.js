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
exports.MessageRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
const vaati_types_1 = require("../types/vaati.types");
let MessageRepository = class MessageRepository {
    constructor(db) {
        this.db = db;
    }
    async findById(tenantId, id) {
        const row = await this.db.knex('vaati_messages')
            .where({ tenant_id: tenantId, id: id })
            .first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByIdempotencyKey(tenantId, idempotencyKey) {
        const row = await this.db.knex('vaati_messages')
            .where({ tenant_id: tenantId, idempotency_key: idempotencyKey })
            .first();
        if (!row) {
            return null;
        }
        return this.mapRow(row);
    }
    async findByCorrelationId(tenantId, correlationId) {
        const rows = await this.db.knex('vaati_messages')
            .where({ tenant_id: tenantId, correlation_id: correlationId })
            .orderBy('created_at', 'desc');
        return rows.map((row) => this.mapRow(row));
    }
    async findPendingOutbox(limit = 100) {
        const rows = await this.db.knex('vaati_messages')
            .where({ status: vaati_types_1.VaatiMessageStatus.PERSISTED })
            .orderBy('created_at', 'asc')
            .limit(limit);
        return rows.map((row) => this.mapRow(row));
    }
    async create(data) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        const now = new Date();
        await this.db.knex('vaati_messages').insert({
            id: data.id,
            tenant_id: data.tenantId,
            exchange_name: data.exchangeName,
            routing_key: data.routingKey,
            correlation_id: (_a = data.correlationId) !== null && _a !== void 0 ? _a : null,
            causation_id: (_b = data.causationId) !== null && _b !== void 0 ? _b : null,
            idempotency_key: (_c = data.idempotencyKey) !== null && _c !== void 0 ? _c : null,
            headers: JSON.stringify((_d = data.headers) !== null && _d !== void 0 ? _d : {}),
            payload: JSON.stringify(data.payload),
            priority: (_e = data.priority) !== null && _e !== void 0 ? _e : 0,
            ttl_ms: (_f = data.ttlMs) !== null && _f !== void 0 ? _f : null,
            max_attempts: (_g = data.maxAttempts) !== null && _g !== void 0 ? _g : 5,
            attempts_made: 0,
            status: (_h = data.status) !== null && _h !== void 0 ? _h : vaati_types_1.VaatiMessageStatus.PERSISTED,
            error_summary: null,
            created_at: now,
            updated_at: now,
        });
        const created = await this.findById(data.tenantId, data.id);
        if (!created) {
            throw new Error(`Failed to persist message ${data.id}`);
        }
        return created;
    }
    async updateStatus(tenantId, id, status, options) {
        const updateData = {
            status: status,
            updated_at: new Date(),
        };
        if ((options === null || options === void 0 ? void 0 : options.errorSummary) !== undefined) {
            updateData.error_summary = options.errorSummary;
        }
        if (options === null || options === void 0 ? void 0 : options.incrementAttempts) {
            updateData.attempts_made = this.db.knex.raw('attempts_made + 1');
        }
        await this.db.knex('vaati_messages')
            .where({ tenant_id: tenantId, id: id })
            .update(updateData);
    }
    mapRow(row) {
        let headers = {};
        if (row.headers) {
            try {
                headers = typeof row.headers === 'string' ? JSON.parse(row.headers) : row.headers;
            }
            catch (_a) {
                headers = {};
            }
        }
        let payload = row.payload;
        if (typeof payload === 'string') {
            try {
                payload = JSON.parse(payload);
            }
            catch (_b) {
            }
        }
        return {
            id: row.id,
            tenantId: row.tenant_id,
            exchangeName: row.exchange_name,
            routingKey: row.routing_key,
            correlationId: row.correlation_id,
            causationId: row.causation_id,
            idempotencyKey: row.idempotency_key,
            headers: headers,
            payload: payload,
            priority: Number(row.priority),
            ttlMs: row.ttl_ms ? Number(row.ttl_ms) : null,
            maxAttempts: Number(row.max_attempts),
            attemptsMade: Number(row.attempts_made),
            status: row.status,
            errorSummary: row.error_summary,
            createdAt: new Date(row.created_at),
            updatedAt: new Date(row.updated_at),
        };
    }
};
exports.MessageRepository = MessageRepository;
exports.MessageRepository = MessageRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], MessageRepository);
//# sourceMappingURL=message.repository.js.map