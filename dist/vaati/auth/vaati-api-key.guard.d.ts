import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { ApiKeyRepository } from '@waha/vaati/repositories/api-key.repository';
import { TenantRepository } from '@waha/vaati/repositories/tenant.repository';
export declare class VaatiApiKeyGuard implements CanActivate {
    private readonly reflector;
    private readonly config;
    private readonly apiKeyRepo;
    private readonly tenantRepo;
    constructor(reflector: Reflector, config: VaatiConfigService, apiKeyRepo: ApiKeyRepository, tenantRepo: TenantRepository);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private extractApiKey;
}
