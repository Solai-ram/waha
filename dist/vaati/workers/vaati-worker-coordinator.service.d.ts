import { OnModuleDestroy } from '@nestjs/common';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { VaatiMetricsService } from '@waha/vaati/observability/vaati-metrics.service';
import { DeadLetterRepository } from '@waha/vaati/repositories/dead-letter.repository';
import { MessageRepository } from '@waha/vaati/repositories/message.repository';
import { QueueRepository } from '@waha/vaati/repositories/queue.repository';
import { VaatiCircuitBreakerService } from '@waha/vaati/workers/circuit-breaker.service';
import { ConsumerHandler, ConsumerSubscription } from '@waha/vaati/workers/consumer-handler.interface';
import { PinoLogger } from 'nestjs-pino';
export declare class VaatiWorkerCoordinator implements OnModuleDestroy {
    private readonly config;
    private readonly queueRepo;
    private readonly messageRepo;
    private readonly dlqRepo;
    private readonly circuitBreaker;
    private readonly metricsService?;
    private readonly logger?;
    private workers;
    private subscriptions;
    private internalHandlers;
    private redisClient;
    private isRedisAvailable;
    constructor(config: VaatiConfigService, queueRepo: QueueRepository, messageRepo: MessageRepository, dlqRepo: DeadLetterRepository, circuitBreaker: VaatiCircuitBreakerService, metricsService?: VaatiMetricsService, logger?: PinoLogger);
    private initRedis;
    getWorkerKey(tenantId: string, queueName: string): string;
    registerInternalHandler(handlerName: string, handler: ConsumerHandler): void;
    subscribe(tenantId: string, queueName: string, options?: {
        targetWebhookUrl?: string;
        internalHandlerName?: string;
        concurrency?: number;
    }): Promise<ConsumerSubscription>;
    unsubscribe(subscriptionId: string): Promise<boolean>;
    getSubscriptions(tenantId?: string): ConsumerSubscription[];
    getActiveWorkers(): Array<{
        workerKey: string;
        running: boolean;
    }>;
    private ensureWorkerRunning;
    private processJob;
    private dispatchWebhook;
    private handleDeadLetter;
    onModuleDestroy(): Promise<void>;
}
