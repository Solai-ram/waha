import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import Redis from 'ioredis';
import { PinoLogger } from 'nestjs-pino';
export interface RateLimitResult {
    allowed: boolean;
    limit: number;
    remaining: number;
    resetMs: number;
}
export declare class VaatiRateLimitService {
    private readonly config;
    private readonly logger;
    private readonly redis?;
    private inMemoryBuckets;
    constructor(config: VaatiConfigService, logger: PinoLogger, redis?: Redis);
    checkRateLimit(tenantId: string, limitPerMinute?: number): Promise<RateLimitResult>;
}
