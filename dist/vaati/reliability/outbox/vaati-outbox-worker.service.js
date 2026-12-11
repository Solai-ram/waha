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
exports.VaatiOutboxWorkerService = void 0;
const common_1 = require("@nestjs/common");
const vaati_queue_service_1 = require("../../broker/queues/vaati-queue.service");
const exchange_router_1 = require("../../broker/routing/exchange-router");
const vaati_config_1 = require("../../config/vaati.config");
const message_repository_1 = require("../../repositories/message.repository");
const vaati_types_1 = require("../../types/vaati.types");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiOutboxWorkerService = class VaatiOutboxWorkerService {
    constructor(config, messageRepo, routerService, queueService, logger) {
        this.config = config;
        this.messageRepo = messageRepo;
        this.routerService = routerService;
        this.queueService = queueService;
        this.logger = logger;
        this.timer = null;
        this.isProcessing = false;
    }
    onModuleInit() {
        if (!this.config.isEnabled) {
            return;
        }
        const intervalMs = 2000;
        this.timer = setInterval(() => {
            this.pollAndDispatch().catch((err) => {
                this.logger.error({ err: err.message }, 'Unhandled error in outbox worker polling cycle');
            });
        }, intervalMs);
        this.logger.info({ intervalMs: intervalMs }, 'Transactional outbox background worker initialized');
    }
    async pollAndDispatch(batchSize = 50) {
        var _a;
        if (this.isProcessing) {
            return 0;
        }
        this.isProcessing = true;
        try {
            const pending = await this.messageRepo.findPendingOutbox(batchSize);
            if (pending.length === 0) {
                return 0;
            }
            this.logger.debug({ count: pending.length }, 'Outbox worker picked up unrouted persisted messages');
            let dispatchedCount = 0;
            for (const msg of pending) {
                try {
                    const matchedQueues = await this.routerService.routeMessage(msg.tenantId, msg.exchangeName, msg.routingKey, msg.headers);
                    if (matchedQueues.length > 0) {
                        for (const queueName of matchedQueues) {
                            await this.queueService.enqueueMessage(msg.tenantId, queueName, msg.id, {
                                messageId: msg.id,
                                tenantId: msg.tenantId,
                                exchange: msg.exchangeName,
                                routingKey: msg.routingKey,
                                correlationId: msg.correlationId,
                                headers: msg.headers,
                                payload: msg.payload,
                            }, {
                                priority: msg.priority,
                                ttl: (_a = msg.ttlMs) !== null && _a !== void 0 ? _a : undefined,
                                maxAttempts: msg.maxAttempts,
                            });
                        }
                        await this.messageRepo.updateStatus(msg.tenantId, msg.id, vaati_types_1.VaatiMessageStatus.ROUTED);
                        dispatchedCount++;
                    }
                }
                catch (err) {
                    this.logger.warn({ messageId: msg.id, tenantId: msg.tenantId, err: err.message }, 'Failed to dispatch message from outbox batch');
                }
            }
            return dispatchedCount;
        }
        finally {
            this.isProcessing = false;
        }
    }
    onModuleDestroy() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
            this.logger.info('Transactional outbox background worker stopped');
        }
    }
};
exports.VaatiOutboxWorkerService = VaatiOutboxWorkerService;
exports.VaatiOutboxWorkerService = VaatiOutboxWorkerService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, nestjs_pino_1.InjectPinoLogger)('VaatiOutboxWorkerService')),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        message_repository_1.MessageRepository,
        exchange_router_1.ExchangeRouterService,
        vaati_queue_service_1.VaatiQueueService,
        nestjs_pino_1.PinoLogger])
], VaatiOutboxWorkerService);
//# sourceMappingURL=vaati-outbox-worker.service.js.map