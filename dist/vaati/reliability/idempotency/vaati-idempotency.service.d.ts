import Redis from 'ioredis';
import { PinoLogger } from 'nestjs-pino';
export declare class VaatiIdempotencyService {
    private readonly logger;
    private readonly redis?;
    private inMemoryCache;
    constructor(logger: PinoLogger, redis?: Redis);
    acquire(tenantId: string, idempotencyKey: string, ttlMs?: number): Promise<boolean>;
    release(tenantId: string, idempotencyKey: string): Promise<void>;
}
