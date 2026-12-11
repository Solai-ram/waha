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
exports.AuditLogRepository = void 0;
const common_1 = require("@nestjs/common");
const vaati_database_1 = require("../database/vaati.database");
let AuditLogRepository = class AuditLogRepository {
    constructor(db) {
        this.db = db;
    }
    async log(data) {
        var _a;
        await this.db.knex('vaati_audit_logs').insert({
            tenant_id: data.tenantId,
            actor_id: data.actorId,
            actor_role: data.actorRole,
            action: data.action,
            resource_type: data.resourceType,
            resource_id: data.resourceId,
            details: data.details ? JSON.stringify(data.details) : null,
            ip_address: (_a = data.ipAddress) !== null && _a !== void 0 ? _a : null,
            timestamp: new Date(),
        });
    }
    async findByTenant(tenantId, options) {
        var _a, _b;
        let query = this.db.knex('vaati_audit_logs').where({ tenant_id: tenantId });
        if (options === null || options === void 0 ? void 0 : options.action) {
            query = query.andWhere({ action: options.action });
        }
        if (options === null || options === void 0 ? void 0 : options.resourceType) {
            query = query.andWhere({ resource_type: options.resourceType });
        }
        const rows = await query
            .orderBy('timestamp', 'desc')
            .limit((_a = options === null || options === void 0 ? void 0 : options.limit) !== null && _a !== void 0 ? _a : 100)
            .offset((_b = options === null || options === void 0 ? void 0 : options.offset) !== null && _b !== void 0 ? _b : 0);
        return rows.map((row) => this.mapRow(row));
    }
    mapRow(row) {
        let details = null;
        if (row.details) {
            try {
                details = typeof row.details === 'string' ? JSON.parse(row.details) : row.details;
            }
            catch (_a) {
                details = null;
            }
        }
        return {
            id: Number(row.id),
            tenantId: row.tenant_id,
            actorId: row.actor_id,
            actorRole: row.actor_role,
            action: row.action,
            resourceType: row.resource_type,
            resourceId: row.resource_id,
            details: details,
            ipAddress: row.ip_address,
            timestamp: new Date(row.timestamp),
        };
    }
};
exports.AuditLogRepository = AuditLogRepository;
exports.AuditLogRepository = AuditLogRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_database_1.VaatiDatabaseService])
], AuditLogRepository);
//# sourceMappingURL=audit-log.repository.js.map