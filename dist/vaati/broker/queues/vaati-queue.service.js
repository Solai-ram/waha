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
exports.VaatiQueueService = void 0;
const common_1 = require("@nestjs/common");
const vaati_config_1 = require("../../config/vaati.config");
const queue_repository_1 = require("../../repositories/queue.repository");
const vaati_types_1 = require("../../types/vaati.types");
const bullmq_1 = require("bullmq");
const ioredis_1 = require("ioredis");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiQueueService = class VaatiQueueService {
    constructor(config, queueRepo, logger) {
        this.config = config;
        this.queueRepo = queueRepo;
        this.logger = logger;
        this.queues = new Map();
        this.redisClient = null;
        this.isRedisAvailable = false;
        this.initRedis();
    }
    initRedis() {
        try {
            this.redisClient = new ioredis_1.default(this.config.redisUrl, {
                maxRetriesPerRequest: null,
                enableReadyCheck: false,
                lazyConnect: true,
            });
            this.redisClient.connect().then(() => {
                this.isRedisAvailable = true;
                this.logger.info({ redisUrl: this.config.redisUrl }, 'Connected to Redis for BullMQ queues');
            }).catch((err) => {
                this.isRedisAvailable = false;
                this.logger.warn({ err: err.message }, 'Redis connection not available, queue service running in fallback mode');
            });
        }
        catch (err) {
            this.isRedisAvailable = false;
            this.logger.warn({ err: err.message }, 'Failed to initialize Redis client for queues');
        }
    }
    getQueueKey(tenantId, queueName) {
        return `${tenantId}_${queueName}`;
    }
    getOrCreateQueue(tenantId, queueName) {
        if (!this.isRedisAvailable || !this.redisClient) {
            return null;
        }
        const key = this.getQueueKey(tenantId, queueName);
        let queue = this.queues.get(key);
        if (!queue) {
            queue = new bullmq_1.Queue(key, {
                connection: this.redisClient,
                prefix: 'vaati',
                defaultJobOptions: {
                    attempts: 5,
                    backoff: {
                        type: 'exponential',
                        delay: 1000,
                    },
                    removeOnComplete: {
                        age: 86400,
                        count: 5000,
                    },
                    removeOnFail: {
                        age: 604800,
                        count: 10000,
                    },
                },
            });
            this.queues.set(key, queue);
        }
        return queue;
    }
    async enqueueMessage(tenantId, queueName, messageId, payload, options) {
        var _a;
        const queue = this.getOrCreateQueue(tenantId, queueName);
        if (!queue) {
            this.logger.warn({ tenantId: tenantId, queueName: queueName }, 'Redis offline, job registered in outbox only');
            return { enqueued: false, jobId: messageId };
        }
        const jobOpts = {
            jobId: messageId,
            priority: (options === null || options === void 0 ? void 0 : options.priority) ? Math.min(Math.max(options.priority, 1), 10) : undefined,
            delay: options === null || options === void 0 ? void 0 : options.delay,
            attempts: (_a = options === null || options === void 0 ? void 0 : options.maxAttempts) !== null && _a !== void 0 ? _a : 5,
        };
        const job = await queue.add('process_message', payload, jobOpts);
        return { enqueued: true, jobId: String(job.id) };
    }
    async pauseQueue(tenantId, queueName) {
        const queue = this.getOrCreateQueue(tenantId, queueName);
        if (queue) {
            await queue.pause();
        }
        await this.queueRepo.updateState(tenantId, queueName, vaati_types_1.VaatiQueueState.PAUSED);
    }
    async resumeQueue(tenantId, queueName) {
        const queue = this.getOrCreateQueue(tenantId, queueName);
        if (queue) {
            await queue.resume();
        }
        await this.queueRepo.updateState(tenantId, queueName, vaati_types_1.VaatiQueueState.ACTIVE);
    }
    async purgeQueue(tenantId, queueName) {
        const queue = this.getOrCreateQueue(tenantId, queueName);
        if (queue) {
            await queue.drain();
            return { purged: true };
        }
        return { purged: false };
    }
    async getQueueMetrics(tenantId, queueName) {
        var _a, _b, _c, _d, _e, _f;
        const queue = this.getOrCreateQueue(tenantId, queueName);
        if (!queue) {
            return { waiting: 0, active: 0, completed: 0, failed: 0, delayed: 0, paused: 0 };
        }
        const counts = await queue.getJobCounts('waiting', 'active', 'completed', 'failed', 'delayed', 'paused');
        return {
            waiting: (_a = counts.waiting) !== null && _a !== void 0 ? _a : 0,
            active: (_b = counts.active) !== null && _b !== void 0 ? _b : 0,
            completed: (_c = counts.completed) !== null && _c !== void 0 ? _c : 0,
            failed: (_d = counts.failed) !== null && _d !== void 0 ? _d : 0,
            delayed: (_e = counts.delayed) !== null && _e !== void 0 ? _e : 0,
            paused: (_f = counts.paused) !== null && _f !== void 0 ? _f : 0,
        };
    }
    async deleteQueue(tenantId, queueName) {
        const key = this.getQueueKey(tenantId, queueName);
        const queue = this.queues.get(key);
        if (queue) {
            await queue.obliterate({ force: true });
            await queue.close();
            this.queues.delete(key);
        }
        await this.queueRepo.delete(tenantId, queueName);
    }
    async onModuleDestroy() {
        for (const [key, queue] of this.queues.entries()) {
            try {
                await queue.close();
            }
            catch (err) {
                this.logger.warn({ key: key, err: err.message }, 'Error closing queue');
            }
        }
        this.queues.clear();
        if (this.redisClient) {
            try {
                await this.redisClient.quit();
            }
            catch (err) {
                this.logger.warn({ err: err.message }, 'Error quitting Redis client');
            }
        }
    }
};
exports.VaatiQueueService = VaatiQueueService;
exports.VaatiQueueService = VaatiQueueService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, nestjs_pino_1.InjectPinoLogger)('VaatiQueueService')),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        queue_repository_1.QueueRepository,
        nestjs_pino_1.PinoLogger])
], VaatiQueueService);
//# sourceMappingURL=vaati-queue.service.js.map