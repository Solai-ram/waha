import { CreateApiKeyDto } from '@waha/vaati/dto/api-key.dto';
import { ApiKeyRepository } from '@waha/vaati/repositories/api-key.repository';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { TenantRepository } from '@waha/vaati/repositories/tenant.repository';
import { VaatiAuthContext, VaatiRole } from '@waha/vaati/types/vaati.types';
export declare class VaatiApiKeysController {
    private readonly apiKeyRepo;
    private readonly tenantRepo;
    private readonly auditRepo;
    constructor(apiKeyRepo: ApiKeyRepository, tenantRepo: TenantRepository, auditRepo: AuditLogRepository);
    createApiKey(dto: CreateApiKeyDto, auth: VaatiAuthContext): Promise<{
        id: string;
        tenantId: string;
        role: VaatiRole;
        keyPrefix: string;
        allowedExchanges: string[];
        allowedQueues: string[];
        expiresAt: Date;
        createdAt: Date;
        rawApiKey: string;
    }>;
    listApiKeys(auth: VaatiAuthContext, tenantId?: string): Promise<import("@waha/vaati/types/vaati.types").VaatiApiKey[]>;
    revokeApiKey(id: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
}
