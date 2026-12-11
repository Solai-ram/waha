import { OnModuleDestroy } from '@nestjs/common';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { QueueRepository } from '@waha/vaati/repositories/queue.repository';
import { Queue } from 'bullmq';
import { PinoLogger } from 'nestjs-pino';
export interface QueueJobCounts {
    waiting: number;
    active: number;
    completed: number;
    failed: number;
    delayed: number;
    paused: number;
}
export declare class VaatiQueueService implements OnModuleDestroy {
    private readonly config;
    private readonly queueRepo;
    private readonly logger;
    private queues;
    private redisClient;
    private isRedisAvailable;
    constructor(config: VaatiConfigService, queueRepo: QueueRepository, logger: PinoLogger);
    private initRedis;
    getQueueKey(tenantId: string, queueName: string): string;
    getOrCreateQueue(tenantId: string, queueName: string): Queue | null;
    enqueueMessage(tenantId: string, queueName: string, messageId: string, payload: any, options?: {
        priority?: number;
        delay?: number;
        ttl?: number;
        maxAttempts?: number;
    }): Promise<{
        enqueued: boolean;
        jobId: string;
    }>;
    pauseQueue(tenantId: string, queueName: string): Promise<void>;
    resumeQueue(tenantId: string, queueName: string): Promise<void>;
    purgeQueue(tenantId: string, queueName: string): Promise<{
        purged: boolean;
    }>;
    getQueueMetrics(tenantId: string, queueName: string): Promise<QueueJobCounts>;
    deleteQueue(tenantId: string, queueName: string): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
