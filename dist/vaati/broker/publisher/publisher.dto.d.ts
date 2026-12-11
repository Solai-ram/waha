export declare class PublishOptionsDto {
    persistent?: boolean;
    priority?: number;
    ttl?: number;
    maxAttempts?: number;
    delay?: number;
    mandatory?: boolean;
}
export declare class PublishMessageDto {
    exchange: string;
    routingKey: string;
    tenantId?: string;
    messageId?: string;
    correlationId?: string;
    causationId?: string;
    idempotencyKey?: string;
    headers?: Record<string, any>;
    payload: any;
    options?: PublishOptionsDto;
}
