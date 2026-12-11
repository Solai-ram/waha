import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { VaatiQueueService } from '@waha/vaati/broker/queues/vaati-queue.service';
import { ExchangeRouterService } from '@waha/vaati/broker/routing/exchange-router';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { MessageRepository } from '@waha/vaati/repositories/message.repository';
import { PinoLogger } from 'nestjs-pino';
export declare class VaatiOutboxWorkerService implements OnModuleInit, OnModuleDestroy {
    private readonly config;
    private readonly messageRepo;
    private readonly routerService;
    private readonly queueService;
    private readonly logger;
    private timer;
    private isProcessing;
    constructor(config: VaatiConfigService, messageRepo: MessageRepository, routerService: ExchangeRouterService, queueService: VaatiQueueService, logger: PinoLogger);
    onModuleInit(): void;
    pollAndDispatch(batchSize?: number): Promise<number>;
    onModuleDestroy(): void;
}
