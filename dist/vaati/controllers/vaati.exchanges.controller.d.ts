import { BindQueueDto, DeclareExchangeDto } from '@waha/vaati/dto/exchange.dto';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { BindingRepository } from '@waha/vaati/repositories/binding.repository';
import { ExchangeRepository } from '@waha/vaati/repositories/exchange.repository';
import { QueueRepository } from '@waha/vaati/repositories/queue.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiExchangesController {
    private readonly exchangeRepo;
    private readonly queueRepo;
    private readonly bindingRepo;
    private readonly auditRepo;
    constructor(exchangeRepo: ExchangeRepository, queueRepo: QueueRepository, bindingRepo: BindingRepository, auditRepo: AuditLogRepository);
    declareExchange(dto: DeclareExchangeDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiExchange>;
    listExchanges(auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiExchange[]>;
    getExchange(name: string, auth: VaatiAuthContext): Promise<{
        bindings: import("@waha/vaati/types/vaati.types").VaatiBinding[];
        id: string;
        tenantId: string;
        name: string;
        type: import("@waha/vaati/types/vaati.types").VaatiExchangeType;
        durable: boolean;
        autoDelete: boolean;
        createdAt: Date;
    }>;
    deleteExchange(name: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
        message: string;
    }>;
    bindQueue(name: string, dto: BindQueueDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiBinding>;
    getBindings(name: string, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiBinding[]>;
    unbindQueue(name: string, queueName: string, auth: VaatiAuthContext, bindingKey?: string): Promise<{
        success: boolean;
    }>;
}
