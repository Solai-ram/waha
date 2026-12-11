"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiRateLimitService = void 0;
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const common_1 = require("@nestjs/common");
const vaati_config_1 = require("../config/vaati.config");
const ioredis_1 = require("ioredis");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiRateLimitService = class VaatiRateLimitService {
    constructor(config, logger, redis) {
        this.config = config;
        this.logger = logger;
        this.redis = redis;
        this.inMemoryBuckets = new Map();
    }
    async checkRateLimit(tenantId, limitPerMinute) {
        const limit = limitPerMinute !== null && limitPerMinute !== void 0 ? limitPerMinute : this.config.rateLimitPerMinute;
        const windowMs = 60000;
        const now = Date.now();
        if (this.redis) {
            try {
                const key = `vaati:ratelimit:${tenantId}:${Math.floor(now / windowMs)}`;
                const currentCount = await this.redis.incr(key);
                if (currentCount === 1) {
                    await this.redis.pexpire(key, windowMs);
                }
                const remaining = Math.max(0, limit - currentCount);
                const resetMs = windowMs - (now % windowMs);
                return {
                    allowed: currentCount <= limit,
                    limit: limit,
                    remaining: remaining,
                    resetMs: resetMs,
                };
            }
            catch (err) {
                this.logger.warn({ err: err, tenantId: tenantId }, 'Redis rate limit failed, falling back to memory');
            }
        }
        let bucket = this.inMemoryBuckets.get(tenantId);
        if (!bucket || now >= bucket.resetAt) {
            bucket = {
                count: 1,
                resetAt: now + windowMs,
            };
            this.inMemoryBuckets.set(tenantId, bucket);
        }
        else {
            bucket.count += 1;
        }
        const remaining = Math.max(0, limit - bucket.count);
        const resetMs = Math.max(0, bucket.resetAt - now);
        return {
            allowed: bucket.count <= limit,
            limit: limit,
            remaining: remaining,
            resetMs: resetMs,
        };
    }
};
exports.VaatiRateLimitService = VaatiRateLimitService;
exports.VaatiRateLimitService = VaatiRateLimitService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_pino_1.InjectPinoLogger)('VaatiRateLimitService')),
    __param(2, (0, common_1.Optional)()),
    __param(2, (0, nestjs_redis_1.InjectRedis)()),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        nestjs_pino_1.PinoLogger,
        ioredis_1.default])
], VaatiRateLimitService);
//# sourceMappingURL=vaati-rate-limit.service.js.map