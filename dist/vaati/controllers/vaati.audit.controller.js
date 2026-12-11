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
exports.VaatiAuditController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const audit_query_dto_1 = require("../observability/dto/audit-query.dto");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiAuditController = class VaatiAuditController {
    constructor(auditRepo) {
        this.auditRepo = auditRepo;
    }
    async getAuditLogs(auth, query) {
        var _a, _b;
        const logs = await this.auditRepo.findByTenant(auth.tenantId, {
            action: query.action,
            resourceType: query.resourceType,
            limit: (_a = query.limit) !== null && _a !== void 0 ? _a : 50,
            offset: (_b = query.offset) !== null && _b !== void 0 ? _b : 0,
        });
        return {
            total: logs.length,
            items: logs,
        };
    }
};
exports.VaatiAuditController = VaatiAuditController;
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.AUDITOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Query immutable tenant audit logs and administrative events' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, audit_query_dto_1.AuditQueryDto]),
    __metadata("design:returntype", Promise)
], VaatiAuditController.prototype, "getAuditLogs", null);
exports.VaatiAuditController = VaatiAuditController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Audit & Compliance Trail'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/audit'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [audit_log_repository_1.AuditLogRepository])
], VaatiAuditController);
//# sourceMappingURL=vaati.audit.controller.js.map