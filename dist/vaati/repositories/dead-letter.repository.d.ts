import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiDeadLetter } from '@waha/vaati/types/vaati.types';
export declare class DeadLetterRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findById(tenantId: string, id: string): Promise<VaatiDeadLetter | null>;
    findByTenant(tenantId: string, options?: {
        queue?: string;
        replayed?: boolean;
        limit?: number;
        offset?: number;
    }): Promise<{
        items: VaatiDeadLetter[];
        total: number;
    }>;
    create(data: {
        id: string;
        tenantId: string;
        messageId: string;
        originalQueue: string;
        originalExchange: string;
        routingKey: string;
        payload: any;
        headers?: Record<string, any> | null;
        failureReason: string;
        stackTrace?: string | null;
        redeliveryCount: number;
        firstFailedAt: Date;
        lastFailedAt: Date;
    }): Promise<VaatiDeadLetter>;
    markReplayed(tenantId: string, id: string): Promise<void>;
    delete(tenantId: string, id: string): Promise<boolean>;
    private mapRow;
}
