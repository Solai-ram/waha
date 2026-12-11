import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiAuditLog, VaatiRole } from '@waha/vaati/types/vaati.types';
export declare class AuditLogRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    log(data: {
        tenantId: string;
        actorId: string;
        actorRole: VaatiRole;
        action: string;
        resourceType: string;
        resourceId: string;
        details?: Record<string, any> | null;
        ipAddress?: string | null;
    }): Promise<void>;
    findByTenant(tenantId: string, options?: {
        action?: string;
        resourceType?: string;
        limit?: number;
        offset?: number;
    }): Promise<VaatiAuditLog[]>;
    private mapRow;
}
