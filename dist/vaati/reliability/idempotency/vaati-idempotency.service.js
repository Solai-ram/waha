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
exports.VaatiIdempotencyService = void 0;
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiIdempotencyService = class VaatiIdempotencyService {
    constructor(logger, redis) {
        this.logger = logger;
        this.redis = redis;
        this.inMemoryCache = new Map();
    }
    async acquire(tenantId, idempotencyKey, ttlMs = 86400000) {
        const key = `vaati:idemp:${tenantId}:${idempotencyKey}`;
        if (this.redis) {
            try {
                const result = await this.redis.set(key, '1', 'PX', ttlMs, 'NX');
                return result === 'OK';
            }
            catch (err) {
                this.logger.warn({ key: key, err: err.message }, 'Redis idempotency acquire failed, falling back to memory');
            }
        }
        const now = Date.now();
        const expiry = this.inMemoryCache.get(key);
        if (expiry && now < expiry) {
            return false;
        }
        this.inMemoryCache.set(key, now + ttlMs);
        return true;
    }
    async release(tenantId, idempotencyKey) {
        const key = `vaati:idemp:${tenantId}:${idempotencyKey}`;
        if (this.redis) {
            try {
                await this.redis.del(key);
            }
            catch (err) {
                this.logger.warn({ key: key, err: err.message }, 'Redis idempotency release failed');
            }
        }
        this.inMemoryCache.delete(key);
    }
};
exports.VaatiIdempotencyService = VaatiIdempotencyService;
exports.VaatiIdempotencyService = VaatiIdempotencyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_pino_1.InjectPinoLogger)('VaatiIdempotencyService')),
    __param(1, (0, common_1.Optional)()),
    __param(1, (0, nestjs_redis_1.InjectRedis)()),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger,
        ioredis_1.default])
], VaatiIdempotencyService);
//# sourceMappingURL=vaati-idempotency.service.js.map