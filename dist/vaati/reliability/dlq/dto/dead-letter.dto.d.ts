export declare class ReplayDeadLetterDto {
    targetExchange?: string;
    targetRoutingKey?: string;
}
export declare class BulkReplayDeadLetterDto {
    queue?: string;
    failurePattern?: string;
    limit?: number;
}
