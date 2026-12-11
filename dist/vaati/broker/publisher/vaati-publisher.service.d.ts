import { VaatiQueueService } from '@waha/vaati/broker/queues/vaati-queue.service';
import { ExchangeRouterService } from '@waha/vaati/broker/routing/exchange-router';
import { VaatiMetricsService } from '@waha/vaati/observability/vaati-metrics.service';
import { VaatiRateLimitService } from '@waha/vaati/rate-limit/vaati-rate-limit.service';
import { MessageRepository } from '@waha/vaati/repositories/message.repository';
import { TenantRepository } from '@waha/vaati/repositories/tenant.repository';
import { VaatiAuthContext, VaatiMessageStatus } from '@waha/vaati/types/vaati.types';
import { PinoLogger } from 'nestjs-pino';
import { PublishMessageDto } from './publisher.dto';
export interface PublishResult {
    success: boolean;
    messageId: string;
    status: VaatiMessageStatus;
    routedQueues: string[];
    duplicate?: boolean;
    timestamp: string;
}
export declare class VaatiPublisherService {
    private readonly messageRepo;
    private readonly tenantRepo;
    private readonly routerService;
    private readonly queueService;
    private readonly rateLimitService;
    private readonly metricsService?;
    private readonly logger?;
    constructor(messageRepo: MessageRepository, tenantRepo: TenantRepository, routerService: ExchangeRouterService, queueService: VaatiQueueService, rateLimitService: VaatiRateLimitService, metricsService?: VaatiMetricsService, logger?: PinoLogger);
    publish(dto: PublishMessageDto, auth: VaatiAuthContext): Promise<PublishResult>;
    private isExchangeAllowed;
}
