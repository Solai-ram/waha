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
exports.VaatiDeadLetterService = void 0;
const common_1 = require("@nestjs/common");
const vaati_publisher_service_1 = require("../../broker/publisher/vaati-publisher.service");
const audit_log_repository_1 = require("../../repositories/audit-log.repository");
const dead_letter_repository_1 = require("../../repositories/dead-letter.repository");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiDeadLetterService = class VaatiDeadLetterService {
    constructor(dlqRepo, publisherService, auditRepo, logger) {
        this.dlqRepo = dlqRepo;
        this.publisherService = publisherService;
        this.auditRepo = auditRepo;
        this.logger = logger;
    }
    async listDeadLetters(tenantId, options) {
        return await this.dlqRepo.findByTenant(tenantId, options);
    }
    async getDeadLetter(tenantId, id) {
        const dl = await this.dlqRepo.findById(tenantId, id);
        if (!dl) {
            throw new common_1.NotFoundException(`Dead letter record ${id} not found`);
        }
        return dl;
    }
    async replayMessage(tenantId, id, dto, auth) {
        var _a, _b;
        const dl = await this.getDeadLetter(tenantId, id);
        const targetExchange = (dto === null || dto === void 0 ? void 0 : dto.targetExchange) || dl.originalExchange;
        const targetRoutingKey = (dto === null || dto === void 0 ? void 0 : dto.targetRoutingKey) || dl.routingKey;
        const pubResult = await this.publisherService.publish({
            exchange: targetExchange,
            routingKey: targetRoutingKey,
            tenantId: tenantId,
            headers: Object.assign(Object.assign({}, ((_a = dl.headers) !== null && _a !== void 0 ? _a : {})), { 'x-vaati-replayed-from': dl.id, 'x-vaati-original-queue': dl.originalQueue }),
            payload: dl.payload,
        }, auth !== null && auth !== void 0 ? auth : {
            tenantId: tenantId,
            actorId: 'dlq_replay_system',
            actorRole: (_b = auth === null || auth === void 0 ? void 0 : auth.actorRole) !== null && _b !== void 0 ? _b : 'ADMIN',
            apiKeyId: null,
            allowedExchanges: ['*'],
            allowedQueues: ['*'],
        });
        await this.dlqRepo.markReplayed(tenantId, id);
        if (auth) {
            await this.auditRepo.log({
                tenantId: tenantId,
                actorId: auth.actorId,
                actorRole: auth.actorRole,
                action: 'DEAD_LETTER_REPLAYED',
                resourceType: 'DEAD_LETTER',
                resourceId: id,
                details: { newMessageId: pubResult.messageId, targetExchange: targetExchange },
            });
        }
        this.logger.info({ deadLetterId: id, newMessageId: pubResult.messageId, targetExchange: targetExchange }, 'Dead letter message successfully replayed');
        return {
            success: true,
            newMessageId: pubResult.messageId,
        };
    }
    async bulkReplay(tenantId, filter, auth) {
        var _a;
        const queryRes = await this.dlqRepo.findByTenant(tenantId, {
            queue: filter.queue,
            replayed: false,
            limit: (_a = filter.limit) !== null && _a !== void 0 ? _a : 50,
        });
        let candidates = queryRes.items;
        if (filter.failurePattern) {
            const pattern = filter.failurePattern.toLowerCase();
            candidates = candidates.filter((item) => item.failureReason.toLowerCase().includes(pattern));
        }
        const replayedIds = [];
        for (const item of candidates) {
            try {
                await this.replayMessage(tenantId, item.id, undefined, auth);
                replayedIds.push(item.id);
            }
            catch (err) {
                this.logger.warn({ id: item.id, err: err.message }, 'Failed to replay dead letter in bulk batch');
            }
        }
        await this.auditRepo.log({
            tenantId: tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'DEAD_LETTER_BULK_REPLAYED',
            resourceType: 'DEAD_LETTER',
            resourceId: `batch_${replayedIds.length}`,
            details: { replayedCount: replayedIds.length, replayedIds: replayedIds },
        });
        return {
            replayedCount: replayedIds.length,
            replayedIds: replayedIds,
        };
    }
    async discard(tenantId, id, auth) {
        const dl = await this.getDeadLetter(tenantId, id);
        await this.dlqRepo.delete(tenantId, id);
        await this.auditRepo.log({
            tenantId: tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'DEAD_LETTER_DISCARDED',
            resourceType: 'DEAD_LETTER',
            resourceId: id,
            details: { originalQueue: dl.originalQueue, reason: dl.failureReason },
        });
        this.logger.info({ deadLetterId: id, tenantId: tenantId }, 'Dead letter permanently discarded');
        return { success: true };
    }
};
exports.VaatiDeadLetterService = VaatiDeadLetterService;
exports.VaatiDeadLetterService = VaatiDeadLetterService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, nestjs_pino_1.InjectPinoLogger)('VaatiDeadLetterService')),
    __metadata("design:paramtypes", [dead_letter_repository_1.DeadLetterRepository,
        vaati_publisher_service_1.VaatiPublisherService,
        audit_log_repository_1.AuditLogRepository,
        nestjs_pino_1.PinoLogger])
], VaatiDeadLetterService);
//# sourceMappingURL=vaati-dead-letter.service.js.map