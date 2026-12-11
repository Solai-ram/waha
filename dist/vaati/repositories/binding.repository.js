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
exports.BindingRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
let BindingRepository = class BindingRepository {
    constructor(db) {
        this.db = db;
    }
    async findByExchange(tenantId, exchangeName) {
        const rows = await this.db.knex('vaati_bindings')
            .where({ tenant_id: tenantId, exchange_name: exchangeName });
        return rows.map((row) => this.mapRow(row));
    }
    async findByQueue(tenantId, queueName) {
        const rows = await this.db.knex('vaati_bindings')
            .where({ tenant_id: tenantId, queue_name: queueName });
        return rows.map((row) => this.mapRow(row));
    }
    async bind(data) {
        var _a;
        const bindingKey = (_a = data.bindingKey) !== null && _a !== void 0 ? _a : '';
        const existing = await this.db.knex('vaati_bindings')
            .where({
            tenant_id: data.tenantId,
            exchange_name: data.exchangeName,
            queue_name: data.queueName,
            binding_key: bindingKey,
        })
            .first();
        if (existing) {
            return this.mapRow(existing);
        }
        const now = new Date();
        await this.db.knex('vaati_bindings').insert({
            id: data.id,
            tenant_id: data.tenantId,
            exchange_name: data.exchangeName,
            queue_name: data.queueName,
            binding_key: bindingKey,
            header_rules: data.headerRules ? JSON.stringify(data.headerRules) : null,
            created_at: now,
        });
        const created = await this.db.knex('vaati_bindings')
            .where({ id: data.id })
            .first();
        if (!created) {
            throw new Error(`Failed to bind queue ${data.queueName} to exchange ${data.exchangeName}`);
        }
        return this.mapRow(created);
    }
    async unbind(tenantId, exchangeName, queueName, bindingKey = '') {
        const count = await this.db.knex('vaati_bindings')
            .where({
            tenant_id: tenantId,
            exchange_name: exchangeName,
            queue_name: queueName,
            binding_key: bindingKey,
        })
            .delete();
        return count > 0;
    }
    mapRow(row) {
        let headerRules = null;
        if (row.header_rules) {
            try {
                headerRules = typeof row.header_rules === 'string'
                    ? JSON.parse(row.header_rules)
                    : row.header_rules;
            }
            catch (_a) {
                headerRules = null;
            }
        }
        return {
            id: row.id,
            tenantId: row.tenant_id,
            exchangeName: row.exchange_name,
            queueName: row.queue_name,
            bindingKey: row.binding_key,
            headerRules: headerRules,
            createdAt: new Date(row.created_at),
        };
    }
};
exports.BindingRepository = BindingRepository;
exports.BindingRepository = BindingRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], BindingRepository);
//# sourceMappingURL=binding.repository.js.map