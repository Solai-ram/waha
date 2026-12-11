export declare function generateTraceparent(): string;
export declare function extractOrCreateTraceparent(headers?: Record<string, any>): string;
export declare function injectTraceparent(headers: Record<string, any>, traceparent: string): void;
