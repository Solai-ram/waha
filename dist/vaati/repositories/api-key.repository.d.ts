import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiApiKey, VaatiRole } from '@waha/vaati/types/vaati.types';
export declare class ApiKeyRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findByRawKey(rawKey: string): Promise<VaatiApiKey | null>;
    findById(id: string): Promise<VaatiApiKey | null>;
    findByTenant(tenantId: string): Promise<VaatiApiKey[]>;
    create(data: {
        id: string;
        tenantId: string;
        rawKey: string;
        role: VaatiRole;
        allowedExchanges?: string[];
        allowedQueues?: string[];
        expiresAt?: Date | null;
    }): Promise<{
        apiKey: VaatiApiKey;
        rawKey: string;
    }>;
    revoke(id: string): Promise<void>;
    private mapRow;
}
