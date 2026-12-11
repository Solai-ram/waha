import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
import { SubscribeConsumerDto } from '@waha/vaati/workers/dto/consumer.dto';
import { VaatiWorkerCoordinator } from '@waha/vaati/workers/vaati-worker-coordinator.service';
export declare class VaatiConsumersController {
    private readonly coordinator;
    private readonly auditRepo;
    constructor(coordinator: VaatiWorkerCoordinator, auditRepo: AuditLogRepository);
    subscribe(dto: SubscribeConsumerDto, auth: VaatiAuthContext): Promise<import("../workers/consumer-handler.interface").ConsumerSubscription>;
    listSubscriptions(auth: VaatiAuthContext): Promise<import("../workers/consumer-handler.interface").ConsumerSubscription[]>;
    unsubscribe(id: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
}
