export declare class VaatiConfigService {
    get isEnabled(): boolean;
    get databaseUrl(): string;
    get databaseType(): 'pg' | 'better-sqlite3';
    get sqliteFilePath(): string;
    get redisUrl(): string;
    get defaultTenantId(): string;
    get defaultTenantName(): string;
    get masterApiKey(): string;
    get rateLimitPerMinute(): number;
    get maxPayloadBytes(): number;
    get apiKeyHeader(): string;
}
