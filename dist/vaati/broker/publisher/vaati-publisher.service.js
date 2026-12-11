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
exports.VaatiPublisherService = void 0;
const crypto = require("node:crypto");
const common_1 = require("@nestjs/common");
const vaati_queue_service_1 = require("../queues/vaati-queue.service");
const exchange_router_1 = require("../routing/exchange-router");
const topic_matcher_1 = require("../routing/topic-matcher");
const tracing_utils_1 = require("../../observability/tracing.utils");
const vaati_metrics_service_1 = require("../../observability/vaati-metrics.service");
const vaati_rate_limit_service_1 = require("../../rate-limit/vaati-rate-limit.service");
const message_repository_1 = require("../../repositories/message.repository");
const tenant_repository_1 = require("../../repositories/tenant.repository");
const vaati_types_1 = require("../../types/vaati.types");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiPublisherService = class VaatiPublisherService {
    constructor(messageRepo, tenantRepo, routerService, queueService, rateLimitService, metricsService, logger) {
        this.messageRepo = messageRepo;
        this.tenantRepo = tenantRepo;
        this.routerService = routerService;
        this.queueService = queueService;
        this.rateLimitService = rateLimitService;
        this.metricsService = metricsService;
        this.logger = logger;
    }
    async publish(dto, auth) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        const targetTenantId = (_a = dto.tenantId) !== null && _a !== void 0 ? _a : auth.tenantId;
        if (auth.actorRole !== vaati_types_1.VaatiRole.ADMIN && targetTenantId !== auth.tenantId) {
            throw new common_1.ForbiddenException('Actors without ADMIN role cannot publish to other tenants');
        }
        if (!this.isExchangeAllowed(auth.allowedExchanges, dto.exchange)) {
            throw new common_1.ForbiddenException(`API Key not permitted to publish to exchange ${dto.exchange}`);
        }
        const tenant = await this.tenantRepo.findById(targetTenantId);
        if (!tenant || tenant.status !== vaati_types_1.VaatiTenantStatus.ACTIVE) {
            throw new common_1.ForbiddenException(`Tenant ${targetTenantId} is not active`);
        }
        const rateCheck = await this.rateLimitService.checkRateLimit(targetTenantId, tenant.rateLimitPerMinute);
        if (!rateCheck.allowed) {
            throw new common_1.HttpException({
                statusCode: common_1.HttpStatus.TOO_MANY_REQUESTS,
                message: 'Tenant publish rate limit exceeded',
                retryAfterMs: rateCheck.resetMs,
            }, common_1.HttpStatus.TOO_MANY_REQUESTS);
        }
        if (dto.idempotencyKey) {
            const existing = await this.messageRepo.findByIdempotencyKey(targetTenantId, dto.idempotencyKey);
            if (existing) {
                (_b = this.logger) === null || _b === void 0 ? void 0 : _b.info({ tenantId: targetTenantId, idempotencyKey: dto.idempotencyKey, messageId: existing.id }, 'Duplicate message detected via idempotency key; returning existing record');
                return {
                    success: true,
                    messageId: existing.id,
                    status: existing.status,
                    routedQueues: [],
                    duplicate: true,
                    timestamp: existing.createdAt.toISOString(),
                };
            }
        }
        const messageId = (_c = dto.messageId) !== null && _c !== void 0 ? _c : `msg_${crypto.randomUUID()}`;
        const opts = (_d = dto.options) !== null && _d !== void 0 ? _d : {};
        const now = new Date().toISOString();
        const headers = Object.assign({}, ((_e = dto.headers) !== null && _e !== void 0 ? _e : {}));
        const traceparent = (0, tracing_utils_1.extractOrCreateTraceparent)(headers);
        (0, tracing_utils_1.injectTraceparent)(headers, traceparent);
        await this.messageRepo.create({
            id: messageId,
            tenantId: targetTenantId,
            exchangeName: dto.exchange,
            routingKey: dto.routingKey,
            correlationId: (_f = dto.correlationId) !== null && _f !== void 0 ? _f : null,
            causationId: (_g = dto.causationId) !== null && _g !== void 0 ? _g : null,
            idempotencyKey: (_h = dto.idempotencyKey) !== null && _h !== void 0 ? _h : null,
            headers: headers,
            payload: dto.payload,
            priority: (_j = opts.priority) !== null && _j !== void 0 ? _j : 0,
            ttlMs: (_k = opts.ttl) !== null && _k !== void 0 ? _k : null,
            maxAttempts: (_l = opts.maxAttempts) !== null && _l !== void 0 ? _l : 5,
            status: vaati_types_1.VaatiMessageStatus.PERSISTED,
        });
        (_m = this.metricsService) === null || _m === void 0 ? void 0 : _m.recordPublished(targetTenantId, dto.exchange, 'PERSISTED');
        const matchedQueues = await this.routerService.routeMessage(targetTenantId, dto.exchange, dto.routingKey, headers);
        if (opts.mandatory && matchedQueues.length === 0) {
            await this.messageRepo.updateStatus(targetTenantId, messageId, vaati_types_1.VaatiMessageStatus.FAILED, {
                errorSummary: 'Mandatory message could not be routed to any bound queue',
            });
            throw new common_1.UnprocessableEntityException(`Mandatory message could not be routed to any bound queue on exchange ${dto.exchange}`);
        }
        for (const queueName of matchedQueues) {
            await this.queueService.enqueueMessage(targetTenantId, queueName, messageId, {
                messageId: messageId,
                tenantId: targetTenantId,
                exchange: dto.exchange,
                routingKey: dto.routingKey,
                correlationId: dto.correlationId,
                headers: headers,
                payload: dto.payload,
            }, {
                priority: opts.priority,
                delay: opts.delay,
                ttl: opts.ttl,
                maxAttempts: opts.maxAttempts,
            });
            (_o = this.metricsService) === null || _o === void 0 ? void 0 : _o.recordRouted(targetTenantId, dto.exchange, queueName);
        }
        const finalStatus = matchedQueues.length > 0 ? vaati_types_1.VaatiMessageStatus.ROUTED : vaati_types_1.VaatiMessageStatus.PERSISTED;
        await this.messageRepo.updateStatus(targetTenantId, messageId, finalStatus);
        (_p = this.logger) === null || _p === void 0 ? void 0 : _p.info({ tenantId: targetTenantId, exchange: dto.exchange, routingKey: dto.routingKey, messageId: messageId, routedQueues: matchedQueues }, 'Message successfully routed');
        return {
            success: true,
            messageId: messageId,
            status: finalStatus,
            routedQueues: matchedQueues,
            timestamp: now,
        };
    }
    isExchangeAllowed(allowedExchanges, exchange) {
        if (!allowedExchanges || allowedExchanges.length === 0) {
            return false;
        }
        for (const pattern of allowedExchanges) {
            if (pattern === '*' || pattern === exchange) {
                return true;
            }
            if ((0, topic_matcher_1.matchTopic)(pattern, exchange)) {
                return true;
            }
        }
        return false;
    }
};
exports.VaatiPublisherService = VaatiPublisherService;
exports.VaatiPublisherService = VaatiPublisherService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Optional)()),
    __param(6, (0, nestjs_pino_1.InjectPinoLogger)('VaatiPublisherService')),
    __metadata("design:paramtypes", [message_repository_1.MessageRepository,
        tenant_repository_1.TenantRepository,
        exchange_router_1.ExchangeRouterService,
        vaati_queue_service_1.VaatiQueueService,
        vaati_rate_limit_service_1.VaatiRateLimitService,
        vaati_metrics_service_1.VaatiMetricsService,
        nestjs_pino_1.PinoLogger])
], VaatiPublisherService);
//# sourceMappingURL=vaati-publisher.service.js.map