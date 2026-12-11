import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiMessage, VaatiMessageStatus } from '@waha/vaati/types/vaati.types';
export declare class MessageRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findById(tenantId: string, id: string): Promise<VaatiMessage | null>;
    findByIdempotencyKey(tenantId: string, idempotencyKey: string): Promise<VaatiMessage | null>;
    findByCorrelationId(tenantId: string, correlationId: string): Promise<VaatiMessage[]>;
    findPendingOutbox(limit?: number): Promise<VaatiMessage[]>;
    create(data: {
        id: string;
        tenantId: string;
        exchangeName: string;
        routingKey: string;
        correlationId?: string | null;
        causationId?: string | null;
        idempotencyKey?: string | null;
        headers?: Record<string, any>;
        payload: any;
        priority?: number;
        ttlMs?: number | null;
        maxAttempts?: number;
        status?: VaatiMessageStatus;
    }): Promise<VaatiMessage>;
    updateStatus(tenantId: string, id: string, status: VaatiMessageStatus, options?: {
        errorSummary?: string | null;
        incrementAttempts?: boolean;
    }): Promise<void>;
    private mapRow;
}
