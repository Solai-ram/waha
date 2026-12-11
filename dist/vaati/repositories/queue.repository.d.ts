import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiQueue, VaatiQueueState } from '@waha/vaati/types/vaati.types';
export declare class QueueRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findByName(tenantId: string, name: string): Promise<VaatiQueue | null>;
    findByTenant(tenantId: string): Promise<VaatiQueue[]>;
    declare(data: {
        id: string;
        tenantId: string;
        name: string;
        durable?: boolean;
        priority?: boolean;
        maxAttempts?: number;
        messageTtlMs?: number;
        deadLetterExchange?: string | null;
        deadLetterRoutingKey?: string | null;
        concurrencyLimit?: number;
    }): Promise<VaatiQueue>;
    updateState(tenantId: string, name: string, state: VaatiQueueState): Promise<void>;
    delete(tenantId: string, name: string): Promise<boolean>;
    private mapRow;
}
