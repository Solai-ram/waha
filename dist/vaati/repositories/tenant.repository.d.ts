import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiTenant, VaatiTenantStatus } from '@waha/vaati/types/vaati.types';
export declare class TenantRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findById(id: string): Promise<VaatiTenant | null>;
    findAll(): Promise<VaatiTenant[]>;
    create(tenant: {
        id: string;
        name: string;
        status?: VaatiTenantStatus;
        rateLimitPerMinute?: number;
        maxQueues?: number;
        maxPayloadBytes?: number;
    }): Promise<VaatiTenant>;
    updateStatus(id: string, status: VaatiTenantStatus): Promise<void>;
    updateQuotas(id: string, quotas: {
        rateLimitPerMinute?: number;
        maxQueues?: number;
        maxPayloadBytes?: number;
    }): Promise<void>;
    private mapRow;
}
