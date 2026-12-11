import { VaatiQueueService } from '@waha/vaati/broker/queues/vaati-queue.service';
import { DeclareQueueDto } from '@waha/vaati/dto/queue.dto';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { QueueRepository } from '@waha/vaati/repositories/queue.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiQueuesController {
    private readonly queueRepo;
    private readonly queueService;
    private readonly auditRepo;
    constructor(queueRepo: QueueRepository, queueService: VaatiQueueService, auditRepo: AuditLogRepository);
    declareQueue(dto: DeclareQueueDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiQueue>;
    listQueues(auth: VaatiAuthContext): Promise<{
        metrics: import("@waha/vaati/broker/queues/vaati-queue.service").QueueJobCounts;
        id: string;
        tenantId: string;
        name: string;
        durable: boolean;
        priority: boolean;
        maxAttempts: number;
        messageTtlMs: number;
        deadLetterExchange: string | null;
        deadLetterRoutingKey: string | null;
        state: import("@waha/vaati/types/vaati.types").VaatiQueueState;
        concurrencyLimit: number;
        createdAt: Date;
    }[]>;
    getQueue(name: string, auth: VaatiAuthContext): Promise<{
        metrics: import("@waha/vaati/broker/queues/vaati-queue.service").QueueJobCounts;
        id: string;
        tenantId: string;
        name: string;
        durable: boolean;
        priority: boolean;
        maxAttempts: number;
        messageTtlMs: number;
        deadLetterExchange: string | null;
        deadLetterRoutingKey: string | null;
        state: import("@waha/vaati/types/vaati.types").VaatiQueueState;
        concurrencyLimit: number;
        createdAt: Date;
    }>;
    pauseQueue(name: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
    resumeQueue(name: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
    purgeQueue(name: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
    deleteQueue(name: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
}
