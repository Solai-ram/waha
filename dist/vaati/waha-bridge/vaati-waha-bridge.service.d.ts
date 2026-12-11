import { OnApplicationBootstrap } from '@nestjs/common';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { SessionPluginsProvider, SessionPluginsService } from '@waha/plugins/SessionPluginsService';
import { VaatiPublisherService } from '@waha/vaati/broker/publisher/vaati-publisher.service';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { BindingRepository } from '@waha/vaati/repositories/binding.repository';
import { ExchangeRepository } from '@waha/vaati/repositories/exchange.repository';
import { QueueRepository } from '@waha/vaati/repositories/queue.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
import { VaatiWorkerCoordinator } from '@waha/vaati/workers/vaati-worker-coordinator.service';
import { PinoLogger } from 'nestjs-pino';
import { WahaSendCommandDto } from './dto/waha-command.dto';
export declare class VaatiWahaBridgeService implements OnApplicationBootstrap, SessionPluginsProvider {
    private readonly config;
    private readonly exchangeRepo;
    private readonly queueRepo;
    private readonly bindingRepo;
    private readonly publisherService;
    private readonly workerCoordinator;
    private readonly pluginsService?;
    private readonly sessionManager?;
    private readonly logger?;
    private readonly tenantId;
    private inboundEventsCount;
    private outboundCommandsCount;
    constructor(config: VaatiConfigService, exchangeRepo: ExchangeRepository, queueRepo: QueueRepository, bindingRepo: BindingRepository, publisherService: VaatiPublisherService, workerCoordinator: VaatiWorkerCoordinator, pluginsService?: SessionPluginsService, sessionManager?: SessionManager, logger?: PinoLogger);
    onApplicationBootstrap(): Promise<void>;
    plugins(session: any): any[];
    private initBrokerTopology;
    private registerOutboundWorker;
    handleOutboundMessage(payload: any): Promise<any>;
    publishInboundEvent(session: string, event: string, payload: any): Promise<any>;
    dispatchOutboundCommand(dto: WahaSendCommandDto, auth: VaatiAuthContext): Promise<any>;
    getMetrics(): {
        inboundEventsForwarded: number;
        outboundCommandsProcessed: number;
        topology: {
            eventsExchange: string;
            commandsExchange: string;
            outboundQueue: string;
        };
    };
}
