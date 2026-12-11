import { VaatiExchangeType } from '@waha/vaati/types/vaati.types';
export declare class DeclareExchangeDto {
    name: string;
    type: VaatiExchangeType;
    durable?: boolean;
    autoDelete?: boolean;
}
export declare class BindQueueDto {
    queueName: string;
    bindingKey?: string;
    headerRules?: Record<string, any>;
}
