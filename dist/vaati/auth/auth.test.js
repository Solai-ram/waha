"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const decorators_1 = require("./decorators");
const vaati_api_key_guard_1 = require("./vaati-api-key.guard");
const vaati_rbac_guard_1 = require("./vaati-rbac.guard");
const vaati_types_1 = require("../types/vaati.types");
describe('VAATI Auth & RBAC Guards Test Suite', () => {
    let reflector;
    let config;
    let apiKeyRepo;
    let tenantRepo;
    let apiKeyGuard;
    let rbacGuard;
    beforeEach(() => {
        reflector = new core_1.Reflector();
        config = {
            apiKeyHeader: 'x-vaati-api-key',
            masterApiKey: 'master_secret_666',
            defaultTenantId: 'default',
        };
        apiKeyRepo = {
            findByRawKey: jest.fn(),
        };
        tenantRepo = {
            findById: jest.fn(),
        };
        apiKeyGuard = new vaati_api_key_guard_1.VaatiApiKeyGuard(reflector, config, apiKeyRepo, tenantRepo);
        rbacGuard = new vaati_rbac_guard_1.VaatiRbacGuard(reflector);
    });
    function createMockContext(headers = {}, vaatiContext) {
        const request = {
            headers: headers,
            query: {},
            vaatiContext: vaatiContext,
        };
        return {
            switchToHttp: () => ({
                getRequest: () => request,
            }),
            getHandler: () => ({}),
            getClass: () => ({}),
        };
    }
    describe('VaatiApiKeyGuard', () => {
        test('authenticates with master API key and populates ADMIN role', async () => {
            tenantRepo.findById.mockResolvedValueOnce({
                id: 'default',
                status: vaati_types_1.VaatiTenantStatus.ACTIVE,
            });
            const ctx = createMockContext({ 'x-vaati-api-key': 'master_secret_666' });
            const allowed = await apiKeyGuard.canActivate(ctx);
            expect(allowed).toBe(true);
            const req = ctx.switchToHttp().getRequest();
            expect(req.vaatiContext).toBeDefined();
            expect(req.vaatiContext.actorRole).toBe(vaati_types_1.VaatiRole.ADMIN);
            expect(req.vaatiContext.tenantId).toBe('default');
        });
        test('authenticates with scoped API key and respects tenant status', async () => {
            apiKeyRepo.findByRawKey.mockResolvedValueOnce({
                id: 'key_1',
                tenantId: 'hosp_01',
                role: vaati_types_1.VaatiRole.PUBLISHER,
                allowedExchanges: ['*'],
                allowedQueues: ['*'],
                expiresAt: null,
            });
            tenantRepo.findById.mockResolvedValueOnce({
                id: 'hosp_01',
                status: vaati_types_1.VaatiTenantStatus.ACTIVE,
            });
            const ctx = createMockContext({ authorization: 'Bearer scoped_token_abc' });
            const allowed = await apiKeyGuard.canActivate(ctx);
            expect(allowed).toBe(true);
            const req = ctx.switchToHttp().getRequest();
            expect(req.vaatiContext.tenantId).toBe('hosp_01');
            expect(req.vaatiContext.actorRole).toBe(vaati_types_1.VaatiRole.PUBLISHER);
        });
        test('throws UnauthorizedException when no API key provided', async () => {
            const ctx = createMockContext({});
            await expect(apiKeyGuard.canActivate(ctx)).rejects.toThrow(common_1.UnauthorizedException);
        });
        test('throws ForbiddenException when tenant is SUSPENDED', async () => {
            apiKeyRepo.findByRawKey.mockResolvedValueOnce({
                id: 'key_1',
                tenantId: 'hosp_01',
                role: vaati_types_1.VaatiRole.PUBLISHER,
                expiresAt: null,
            });
            tenantRepo.findById.mockResolvedValueOnce({
                id: 'hosp_01',
                status: vaati_types_1.VaatiTenantStatus.SUSPENDED,
            });
            const ctx = createMockContext({ 'x-vaati-api-key': 'scoped_key' });
            await expect(apiKeyGuard.canActivate(ctx)).rejects.toThrow(common_1.ForbiddenException);
        });
    });
    describe('VaatiRbacGuard', () => {
        test('grants access when role matches required role', () => {
            jest.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
                if (key === decorators_1.VAATI_ROLES_KEY) {
                    return [vaati_types_1.VaatiRole.PUBLISHER];
                }
                return false;
            });
            const ctx = createMockContext({}, { actorRole: vaati_types_1.VaatiRole.PUBLISHER });
            expect(rbacGuard.canActivate(ctx)).toBe(true);
        });
        test('ADMIN role satisfies any requirement', () => {
            jest.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
                if (key === decorators_1.VAATI_ROLES_KEY) {
                    return [vaati_types_1.VaatiRole.CONSUMER];
                }
                return false;
            });
            const ctx = createMockContext({}, { actorRole: vaati_types_1.VaatiRole.ADMIN });
            expect(rbacGuard.canActivate(ctx)).toBe(true);
        });
        test('throws ForbiddenException when role is insufficient', () => {
            jest.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
                if (key === decorators_1.VAATI_ROLES_KEY) {
                    return [vaati_types_1.VaatiRole.ADMIN];
                }
                return false;
            });
            const ctx = createMockContext({}, { actorRole: vaati_types_1.VaatiRole.CONSUMER });
            expect(() => rbacGuard.canActivate(ctx)).toThrow(common_1.ForbiddenException);
        });
    });
});
//# sourceMappingURL=auth.test.js.map