import { BindingRepository } from '@waha/vaati/repositories/binding.repository';
import { ExchangeRepository } from '@waha/vaati/repositories/exchange.repository';
export declare class ExchangeRouterService {
    private readonly exchangeRepo;
    private readonly bindingRepo;
    constructor(exchangeRepo: ExchangeRepository, bindingRepo: BindingRepository);
    routeMessage(tenantId: string, exchangeName: string, routingKey: string, headers?: Record<string, any>): Promise<string[]>;
    private isBindingMatched;
    private matchHeaders;
}
