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
exports.VaatiWorkerCoordinator = void 0;
const crypto = require("node:crypto");
const common_1 = require("@nestjs/common");
const vaati_config_1 = require("../config/vaati.config");
const tracing_utils_1 = require("../observability/tracing.utils");
const vaati_metrics_service_1 = require("../observability/vaati-metrics.service");
const dead_letter_repository_1 = require("../repositories/dead-letter.repository");
const message_repository_1 = require("../repositories/message.repository");
const queue_repository_1 = require("../repositories/queue.repository");
const vaati_types_1 = require("../types/vaati.types");
const circuit_breaker_service_1 = require("./circuit-breaker.service");
const bullmq_1 = require("bullmq");
const ioredis_1 = require("ioredis");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiWorkerCoordinator = class VaatiWorkerCoordinator {
    constructor(config, queueRepo, messageRepo, dlqRepo, circuitBreaker, metricsService, logger) {
        this.config = config;
        this.queueRepo = queueRepo;
        this.messageRepo = messageRepo;
        this.dlqRepo = dlqRepo;
        this.circuitBreaker = circuitBreaker;
        this.metricsService = metricsService;
        this.logger = logger;
        this.workers = new Map();
        this.subscriptions = new Map();
        this.internalHandlers = new Map();
        this.redisClient = null;
        this.isRedisAvailable = false;
        this.initRedis();
    }
    initRedis() {
        var _a;
        try {
            this.redisClient = new ioredis_1.default(this.config.redisUrl, {
                maxRetriesPerRequest: null,
                enableReadyCheck: false,
                lazyConnect: true,
            });
            this.redisClient.connect().then(() => {
                var _a;
                this.isRedisAvailable = true;
                (_a = this.logger) === null || _a === void 0 ? void 0 : _a.info({ redisUrl: this.config.redisUrl }, 'Connected to Redis for worker coordination');
            }).catch((err) => {
                var _a;
                this.isRedisAvailable = false;
                (_a = this.logger) === null || _a === void 0 ? void 0 : _a.warn({ err: err.message }, 'Redis connection unavailable for worker coordinator');
            });
        }
        catch (err) {
            this.isRedisAvailable = false;
            (_a = this.logger) === null || _a === void 0 ? void 0 : _a.warn({ err: err.message }, 'Failed to initialize Redis client in coordinator');
        }
    }
    getWorkerKey(tenantId, queueName) {
        return `${tenantId}_${queueName}`;
    }
    registerInternalHandler(handlerName, handler) {
        var _a;
        this.internalHandlers.set(handlerName, handler);
        (_a = this.logger) === null || _a === void 0 ? void 0 : _a.info({ handler: handlerName }, 'Registered internal consumer handler');
    }
    async subscribe(tenantId, queueName, options) {
        var _a, _b;
        const queue = await this.queueRepo.findByName(tenantId, queueName);
        if (!queue) {
            throw new Error(`Queue ${queueName} not found for tenant ${tenantId}`);
        }
        const subId = `sub_${crypto.randomUUID()}`;
        const sub = {
            id: subId,
            tenantId: tenantId,
            queueName: queueName,
            targetWebhookUrl: options === null || options === void 0 ? void 0 : options.targetWebhookUrl,
            internalHandlerName: options === null || options === void 0 ? void 0 : options.internalHandlerName,
            concurrency: (_b = (_a = options === null || options === void 0 ? void 0 : options.concurrency) !== null && _a !== void 0 ? _a : queue.concurrencyLimit) !== null && _b !== void 0 ? _b : 50,
            createdAt: new Date(),
        };
        this.subscriptions.set(subId, sub);
        await this.ensureWorkerRunning(tenantId, queueName, queue, sub.concurrency);
        return sub;
    }
    async unsubscribe(subscriptionId) {
        const sub = this.subscriptions.get(subscriptionId);
        if (!sub) {
            return false;
        }
        this.subscriptions.delete(subscriptionId);
        const hasRemaining = Array.from(this.subscriptions.values()).some((s) => s.tenantId === sub.tenantId && s.queueName === sub.queueName);
        if (!hasRemaining) {
            const key = this.getWorkerKey(sub.tenantId, sub.queueName);
            const worker = this.workers.get(key);
            if (worker) {
                await worker.close();
                this.workers.delete(key);
            }
        }
        return true;
    }
    getSubscriptions(tenantId) {
        const all = Array.from(this.subscriptions.values());
        if (tenantId) {
            return all.filter((s) => s.tenantId === tenantId);
        }
        return all;
    }
    getActiveWorkers() {
        return Array.from(this.workers.keys()).map((k) => ({
            workerKey: k,
            running: true,
        }));
    }
    async ensureWorkerRunning(tenantId, queueName, queue, concurrency) {
        var _a;
        if (!this.isRedisAvailable || !this.redisClient) {
            return;
        }
        const workerKey = this.getWorkerKey(tenantId, queueName);
        if (this.workers.has(workerKey)) {
            return;
        }
        const worker = new bullmq_1.Worker(workerKey, async (job) => {
            return await this.processJob(tenantId, queueName, queue, job);
        }, {
            connection: this.redisClient,
            prefix: 'vaati',
            concurrency: concurrency,
            lockDuration: 30000,
        });
        this.workers.set(workerKey, worker);
        (_a = this.logger) === null || _a === void 0 ? void 0 : _a.info({ workerKey: workerKey, concurrency: concurrency }, 'Worker started for queue');
    }
    async processJob(tenantId, queueName, queue, job) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u;
        const messageId = String((_b = (_a = job.data) === null || _a === void 0 ? void 0 : _a.messageId) !== null && _b !== void 0 ? _b : job.id);
        const attemptsMade = job.attemptsMade + 1;
        const maxAttempts = (_c = queue.maxAttempts) !== null && _c !== void 0 ? _c : 5;
        const startTime = Date.now();
        await this.messageRepo.updateStatus(tenantId, messageId, vaati_types_1.VaatiMessageStatus.PROCESSING, {
            incrementAttempts: true,
        });
        const headers = (_e = (_d = job.data) === null || _d === void 0 ? void 0 : _d.headers) !== null && _e !== void 0 ? _e : {};
        const traceparent = (0, tracing_utils_1.extractOrCreateTraceparent)(headers);
        const consumerMsg = {
            messageId: messageId,
            tenantId: tenantId,
            exchange: (_g = (_f = job.data) === null || _f === void 0 ? void 0 : _f.exchange) !== null && _g !== void 0 ? _g : '',
            routingKey: (_j = (_h = job.data) === null || _h === void 0 ? void 0 : _h.routingKey) !== null && _j !== void 0 ? _j : '',
            correlationId: (_k = job.data) === null || _k === void 0 ? void 0 : _k.correlationId,
            headers: headers,
            payload: (_m = (_l = job.data) === null || _l === void 0 ? void 0 : _l.payload) !== null && _m !== void 0 ? _m : job.data,
            attemptsMade: attemptsMade,
        };
        const subs = Array.from(this.subscriptions.values()).filter((s) => s.tenantId === tenantId && s.queueName === queueName);
        try {
            for (const sub of subs) {
                if (sub.internalHandlerName) {
                    const handler = this.internalHandlers.get(sub.internalHandlerName);
                    if (handler) {
                        await handler(consumerMsg);
                    }
                }
                if (sub.targetWebhookUrl) {
                    await this.dispatchWebhook(sub.targetWebhookUrl, consumerMsg, traceparent);
                }
            }
            await this.messageRepo.updateStatus(tenantId, messageId, vaati_types_1.VaatiMessageStatus.ACKNOWLEDGED);
            const durationSeconds = (Date.now() - startTime) / 1000;
            (_o = this.metricsService) === null || _o === void 0 ? void 0 : _o.recordConsumed(tenantId, queueName, 'ack');
            (_p = this.metricsService) === null || _p === void 0 ? void 0 : _p.observeDuration(tenantId, queueName, durationSeconds);
            (_q = this.logger) === null || _q === void 0 ? void 0 : _q.debug({ messageId: messageId, queue: queueName, durationSeconds: durationSeconds }, 'Message processed and ACKNOWLEDGED');
            return { success: true };
        }
        catch (err) {
            const isTerminal = attemptsMade >= maxAttempts;
            if (isTerminal) {
                await this.handleDeadLetter(tenantId, queue, messageId, consumerMsg, err, attemptsMade);
                (_r = this.metricsService) === null || _r === void 0 ? void 0 : _r.recordConsumed(tenantId, queueName, 'dead_letter');
                (_s = this.logger) === null || _s === void 0 ? void 0 : _s.error({ messageId: messageId, queue: queueName, attemptsMade: attemptsMade, error: err.message }, 'Message processing failed terminally; moved to DEAD_LETTERED');
            }
            else {
                await this.messageRepo.updateStatus(tenantId, messageId, vaati_types_1.VaatiMessageStatus.RETRY_SCHEDULED, {
                    errorSummary: err.message,
                });
                (_t = this.metricsService) === null || _t === void 0 ? void 0 : _t.recordConsumed(tenantId, queueName, 'retry');
                (_u = this.logger) === null || _u === void 0 ? void 0 : _u.warn({ messageId: messageId, queue: queueName, attemptsMade: attemptsMade, error: err.message }, 'Message processing failed; RETRY_SCHEDULED');
            }
            throw err;
        }
    }
    async dispatchWebhook(webhookUrl, msg, traceparent) {
        if (!this.circuitBreaker.canExecute(webhookUrl)) {
            throw new Error(`Circuit breaker is OPEN for webhook target: ${webhookUrl}`);
        }
        const payloadStr = JSON.stringify(msg);
        const signature = crypto.createHmac('sha256', this.config.masterApiKey).update(payloadStr).digest('hex');
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);
        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Vaati-Signature': signature,
                    'X-Vaati-Message-Id': msg.messageId,
                    'X-Vaati-Routing-Key': msg.routingKey,
                    'traceparent': traceparent,
                },
                body: payloadStr,
                signal: controller.signal,
            });
            clearTimeout(timeout);
            if (!response.ok) {
                throw new Error(`Webhook returned HTTP error status ${response.status}`);
            }
            this.circuitBreaker.recordSuccess(webhookUrl);
        }
        catch (err) {
            clearTimeout(timeout);
            this.circuitBreaker.recordFailure(webhookUrl);
            throw err;
        }
    }
    async handleDeadLetter(tenantId, queue, messageId, msg, error, attemptsMade) {
        var _a;
        const now = new Date();
        await this.messageRepo.updateStatus(tenantId, messageId, vaati_types_1.VaatiMessageStatus.DEAD_LETTERED, {
            errorSummary: error.message,
        });
        await this.dlqRepo.create({
            id: `dlq_${crypto.randomUUID()}`,
            tenantId: tenantId,
            messageId: messageId,
            originalQueue: queue.name,
            originalExchange: msg.exchange,
            routingKey: msg.routingKey,
            payload: msg.payload,
            headers: msg.headers,
            failureReason: error.message,
            stackTrace: (_a = error.stack) !== null && _a !== void 0 ? _a : null,
            redeliveryCount: attemptsMade,
            firstFailedAt: now,
            lastFailedAt: now,
        });
    }
    async onModuleDestroy() {
        var _a, _b;
        for (const [key, worker] of this.workers.entries()) {
            try {
                await worker.close();
            }
            catch (err) {
                (_a = this.logger) === null || _a === void 0 ? void 0 : _a.warn({ key: key, err: err.message }, 'Error closing worker during shutdown');
            }
        }
        this.workers.clear();
        if (this.redisClient) {
            try {
                await this.redisClient.quit();
            }
            catch (err) {
                (_b = this.logger) === null || _b === void 0 ? void 0 : _b.warn({ err: err.message }, 'Error closing Redis client in coordinator');
            }
        }
    }
};
exports.VaatiWorkerCoordinator = VaatiWorkerCoordinator;
exports.VaatiWorkerCoordinator = VaatiWorkerCoordinator = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Optional)()),
    __param(6, (0, nestjs_pino_1.InjectPinoLogger)('VaatiWorkerCoordinator')),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        queue_repository_1.QueueRepository,
        message_repository_1.MessageRepository,
        dead_letter_repository_1.DeadLetterRepository,
        circuit_breaker_service_1.VaatiCircuitBreakerService,
        vaati_metrics_service_1.VaatiMetricsService,
        nestjs_pino_1.PinoLogger])
], VaatiWorkerCoordinator);
//# sourceMappingURL=vaati-worker-coordinator.service.js.map