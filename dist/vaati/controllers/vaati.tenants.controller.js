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
exports.VaatiTenantsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const tenant_dto_1 = require("../dto/tenant.dto");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const tenant_repository_1 = require("../repositories/tenant.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiTenantsController = class VaatiTenantsController {
    constructor(tenantRepo, auditRepo) {
        this.tenantRepo = tenantRepo;
        this.auditRepo = auditRepo;
    }
    async createTenant(dto, auth) {
        const tenant = await this.tenantRepo.create({
            id: dto.id,
            name: dto.name,
            status: dto.status,
            rateLimitPerMinute: dto.rateLimitPerMinute,
            maxQueues: dto.maxQueues,
            maxPayloadBytes: dto.maxPayloadBytes,
        });
        await this.auditRepo.log({
            tenantId: tenant.id,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'TENANT_CREATED',
            resourceType: 'TENANT',
            resourceId: tenant.id,
            details: { name: tenant.name, quotas: { rateLimitPerMinute: tenant.rateLimitPerMinute } },
        });
        return tenant;
    }
    async listTenants() {
        return await this.tenantRepo.findAll();
    }
    async getTenant(id) {
        const tenant = await this.tenantRepo.findById(id);
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant ${id} not found`);
        }
        return tenant;
    }
    async updateStatus(id, dto, auth) {
        const tenant = await this.tenantRepo.findById(id);
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant ${id} not found`);
        }
        await this.tenantRepo.updateStatus(id, dto.status);
        await this.auditRepo.log({
            tenantId: id,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'TENANT_STATUS_UPDATED',
            resourceType: 'TENANT',
            resourceId: id,
            details: { oldStatus: tenant.status, newStatus: dto.status },
        });
        return await this.tenantRepo.findById(id);
    }
    async updateQuotas(id, dto, auth) {
        const tenant = await this.tenantRepo.findById(id);
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant ${id} not found`);
        }
        await this.tenantRepo.updateQuotas(id, {
            rateLimitPerMinute: dto.rateLimitPerMinute,
            maxQueues: dto.maxQueues,
            maxPayloadBytes: dto.maxPayloadBytes,
        });
        await this.auditRepo.log({
            tenantId: id,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'TENANT_QUOTAS_UPDATED',
            resourceType: 'TENANT',
            resourceId: id,
            details: Object.assign({}, dto),
        });
        return await this.tenantRepo.findById(id);
    }
};
exports.VaatiTenantsController = VaatiTenantsController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new tenant with dedicated quotas and isolation' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tenant_dto_1.CreateTenantDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiTenantsController.prototype, "createTenant", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'List all registered tenants' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VaatiTenantsController.prototype, "listTenants", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Get details of a specific tenant' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VaatiTenantsController.prototype, "getTenant", null);
__decorate([
    (0, common_1.Put)(':id/status'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Update tenant operational status (ACTIVE, SUSPENDED, DECOMMISSIONED)' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, tenant_dto_1.UpdateTenantStatusDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiTenantsController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Put)(':id/quotas'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Update rate limits and resource quotas for a tenant' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, tenant_dto_1.UpdateTenantQuotasDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiTenantsController.prototype, "updateQuotas", null);
exports.VaatiTenantsController = VaatiTenantsController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Tenant Management'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'Master Admin API Key' }),
    (0, common_1.Controller)('api/v1/tenants'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [tenant_repository_1.TenantRepository,
        audit_log_repository_1.AuditLogRepository])
], VaatiTenantsController);
//# sourceMappingURL=vaati.tenants.controller.js.map