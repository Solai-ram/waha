export declare class DeclareQueueDto {
    name: string;
    durable?: boolean;
    priority?: boolean;
    maxAttempts?: number;
    messageTtlMs?: number;
    deadLetterExchange?: string;
    deadLetterRoutingKey?: string;
    concurrencyLimit?: number;
}
