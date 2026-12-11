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
exports.VaatiApiKeysController = void 0;
const openapi = require("@nestjs/swagger");
const crypto = require("node:crypto");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const api_key_dto_1 = require("../dto/api-key.dto");
const api_key_repository_1 = require("../repositories/api-key.repository");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const tenant_repository_1 = require("../repositories/tenant.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiApiKeysController = class VaatiApiKeysController {
    constructor(apiKeyRepo, tenantRepo, auditRepo) {
        this.apiKeyRepo = apiKeyRepo;
        this.tenantRepo = tenantRepo;
        this.auditRepo = auditRepo;
    }
    async createApiKey(dto, auth) {
        const tenant = await this.tenantRepo.findById(dto.tenantId);
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant ${dto.tenantId} not found`);
        }
        const keyId = `key_${crypto.randomBytes(8).toString('hex')}`;
        const rawSecret = `vaati_${dto.role.toLowerCase()}_${crypto.randomBytes(24).toString('hex')}`;
        const { apiKey, rawKey } = await this.apiKeyRepo.create({
            id: keyId,
            tenantId: dto.tenantId,
            rawKey: rawSecret,
            role: dto.role,
            allowedExchanges: dto.allowedExchanges,
            allowedQueues: dto.allowedQueues,
            expiresAt: dto.expiresAt,
        });
        await this.auditRepo.log({
            tenantId: dto.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'API_KEY_CREATED',
            resourceType: 'API_KEY',
            resourceId: keyId,
            details: { role: dto.role, keyPrefix: apiKey.keyPrefix },
        });
        return {
            id: apiKey.id,
            tenantId: apiKey.tenantId,
            role: apiKey.role,
            keyPrefix: apiKey.keyPrefix,
            allowedExchanges: apiKey.allowedExchanges,
            allowedQueues: apiKey.allowedQueues,
            expiresAt: apiKey.expiresAt,
            createdAt: apiKey.createdAt,
            rawApiKey: rawKey,
        };
    }
    async listApiKeys(auth, tenantId) {
        const targetTenant = tenantId !== null && tenantId !== void 0 ? tenantId : auth.tenantId;
        return await this.apiKeyRepo.findByTenant(targetTenant);
    }
    async revokeApiKey(id, auth) {
        const existing = await this.apiKeyRepo.findById(id);
        if (!existing) {
            throw new common_1.NotFoundException(`API key ${id} not found`);
        }
        await this.apiKeyRepo.revoke(id);
        await this.auditRepo.log({
            tenantId: existing.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'API_KEY_REVOKED',
            resourceType: 'API_KEY',
            resourceId: id,
        });
        return { success: true, message: `API key ${id} revoked` };
    }
};
exports.VaatiApiKeysController = VaatiApiKeysController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Issue a new tenant-scoped API key with granular RBAC permissions' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [api_key_dto_1.CreateApiKeyDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiApiKeysController.prototype, "createApiKey", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiQuery)({ name: 'tenantId', required: false, description: 'Filter API keys by tenant' }),
    (0, swagger_1.ApiOperation)({ summary: 'List API keys for a tenant' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __param(1, (0, common_1.Query)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], VaatiApiKeysController.prototype, "listApiKeys", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Revoke an API key immediately' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiApiKeysController.prototype, "revokeApiKey", null);
exports.VaatiApiKeysController = VaatiApiKeysController = __decorate([
    (0, swagger_1.ApiTags)('VAATI API Key & Credential Management'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'Master Admin API Key' }),
    (0, common_1.Controller)('api/v1/api-keys'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [api_key_repository_1.ApiKeyRepository,
        tenant_repository_1.TenantRepository,
        audit_log_repository_1.AuditLogRepository])
], VaatiApiKeysController);
//# sourceMappingURL=vaati.apikeys.controller.js.map