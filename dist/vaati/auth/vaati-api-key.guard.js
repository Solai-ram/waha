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
exports.VaatiApiKeyGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const decorators_1 = require("./decorators");
const vaati_config_1 = require("../config/vaati.config");
const api_key_repository_1 = require("../repositories/api-key.repository");
const tenant_repository_1 = require("../repositories/tenant.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiApiKeyGuard = class VaatiApiKeyGuard {
    constructor(reflector, config, apiKeyRepo, tenantRepo) {
        this.reflector = reflector;
        this.config = config;
        this.apiKeyRepo = apiKeyRepo;
        this.tenantRepo = tenantRepo;
    }
    async canActivate(context) {
        var _a;
        const isPublic = this.reflector.getAllAndOverride(decorators_1.VAATI_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const rawKey = this.extractApiKey(request);
        if (!rawKey) {
            throw new common_1.UnauthorizedException('Missing VAATI API key (provide via x-vaati-api-key header or Bearer token)');
        }
        let authContext;
        if (rawKey === this.config.masterApiKey) {
            const explicitTenant = request.headers['x-vaati-tenant-id'] || ((_a = request.query) === null || _a === void 0 ? void 0 : _a['tenantId']) || this.config.defaultTenantId;
            const tenant = await this.tenantRepo.findById(String(explicitTenant));
            if (!tenant) {
                throw new common_1.ForbiddenException(`Tenant ${explicitTenant} does not exist`);
            }
            if (tenant.status !== vaati_types_1.VaatiTenantStatus.ACTIVE) {
                throw new common_1.ForbiddenException(`Tenant ${tenant.id} is currently ${tenant.status}`);
            }
            authContext = {
                tenantId: tenant.id,
                actorId: 'master_admin',
                actorRole: vaati_types_1.VaatiRole.ADMIN,
                apiKeyId: 'master_key',
                allowedExchanges: ['*'],
                allowedQueues: ['*'],
            };
        }
        else {
            const apiKey = await this.apiKeyRepo.findByRawKey(rawKey);
            if (!apiKey) {
                throw new common_1.UnauthorizedException('Invalid VAATI API key');
            }
            if (apiKey.expiresAt && apiKey.expiresAt.getTime() < Date.now()) {
                throw new common_1.UnauthorizedException('VAATI API key has expired');
            }
            const tenant = await this.tenantRepo.findById(apiKey.tenantId);
            if (!tenant || tenant.status !== vaati_types_1.VaatiTenantStatus.ACTIVE) {
                throw new common_1.ForbiddenException('Tenant associated with API key is not active');
            }
            authContext = {
                tenantId: apiKey.tenantId,
                actorId: apiKey.id,
                actorRole: apiKey.role,
                apiKeyId: apiKey.id,
                allowedExchanges: apiKey.allowedExchanges,
                allowedQueues: apiKey.allowedQueues,
            };
        }
        request.vaatiContext = authContext;
        return true;
    }
    extractApiKey(request) {
        var _a, _b;
        const customHeader = request.headers[this.config.apiKeyHeader.toLowerCase()];
        if (customHeader) {
            return Array.isArray(customHeader) ? customHeader[0] : customHeader;
        }
        const standardHeader = request.headers['x-api-key'];
        if (standardHeader) {
            return Array.isArray(standardHeader) ? standardHeader[0] : standardHeader;
        }
        const authHeader = request.headers['authorization'];
        if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
            return authHeader.slice(7).trim();
        }
        if ((_a = request.query) === null || _a === void 0 ? void 0 : _a['x-vaati-api-key']) {
            return String(request.query['x-vaati-api-key']);
        }
        if ((_b = request.query) === null || _b === void 0 ? void 0 : _b['x-api-key']) {
            return String(request.query['x-api-key']);
        }
        return null;
    }
};
exports.VaatiApiKeyGuard = VaatiApiKeyGuard;
exports.VaatiApiKeyGuard = VaatiApiKeyGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        vaati_config_1.VaatiConfigService,
        api_key_repository_1.ApiKeyRepository,
        tenant_repository_1.TenantRepository])
], VaatiApiKeyGuard);
//# sourceMappingURL=vaati-api-key.guard.js.map