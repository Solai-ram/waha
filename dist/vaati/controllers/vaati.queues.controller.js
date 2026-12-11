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
exports.VaatiQueuesController = void 0;
const openapi = require("@nestjs/swagger");
const crypto = require("node:crypto");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const vaati_queue_service_1 = require("../broker/queues/vaati-queue.service");
const queue_dto_1 = require("../dto/queue.dto");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const queue_repository_1 = require("../repositories/queue.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiQueuesController = class VaatiQueuesController {
    constructor(queueRepo, queueService, auditRepo) {
        this.queueRepo = queueRepo;
        this.queueService = queueService;
        this.auditRepo = auditRepo;
    }
    async declareQueue(dto, auth) {
        const queue = await this.queueRepo.declare({
            id: `q_${crypto.randomUUID()}`,
            tenantId: auth.tenantId,
            name: dto.name,
            durable: dto.durable,
            priority: dto.priority,
            maxAttempts: dto.maxAttempts,
            messageTtlMs: dto.messageTtlMs,
            deadLetterExchange: dto.deadLetterExchange,
            deadLetterRoutingKey: dto.deadLetterRoutingKey,
            concurrencyLimit: dto.concurrencyLimit,
        });
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_DECLARED',
            resourceType: 'QUEUE',
            resourceId: queue.name,
            details: { priority: queue.priority, maxAttempts: queue.maxAttempts },
        });
        return queue;
    }
    async listQueues(auth) {
        const queues = await this.queueRepo.findByTenant(auth.tenantId);
        const enriched = await Promise.all(queues.map(async (q) => {
            const metrics = await this.queueService.getQueueMetrics(auth.tenantId, q.name);
            return Object.assign(Object.assign({}, q), { metrics: metrics });
        }));
        return enriched;
    }
    async getQueue(name, auth) {
        const queue = await this.queueRepo.findByName(auth.tenantId, name);
        if (!queue) {
            throw new common_1.NotFoundException(`Queue ${name} not found`);
        }
        const metrics = await this.queueService.getQueueMetrics(auth.tenantId, name);
        return Object.assign(Object.assign({}, queue), { metrics: metrics });
    }
    async pauseQueue(name, auth) {
        await this.queueService.pauseQueue(auth.tenantId, name);
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_PAUSED',
            resourceType: 'QUEUE',
            resourceId: name,
        });
        return { success: true, message: `Queue ${name} paused` };
    }
    async resumeQueue(name, auth) {
        await this.queueService.resumeQueue(auth.tenantId, name);
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_RESUMED',
            resourceType: 'QUEUE',
            resourceId: name,
        });
        return { success: true, message: `Queue ${name} resumed` };
    }
    async purgeQueue(name, auth) {
        const res = await this.queueService.purgeQueue(auth.tenantId, name);
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_PURGED',
            resourceType: 'QUEUE',
            resourceId: name,
        });
        return { success: res.purged, message: `Queue ${name} purged` };
    }
    async deleteQueue(name, auth) {
        await this.queueService.deleteQueue(auth.tenantId, name);
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_DELETED',
            resourceType: 'QUEUE',
            resourceId: name,
        });
        return { success: true, message: `Queue ${name} deleted` };
    }
};
exports.VaatiQueuesController = VaatiQueuesController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Declare a durable or priority queue' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [queue_dto_1.DeclareQueueDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "declareQueue", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'List all queues with real-time job counts' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "listQueues", null);
__decorate([
    (0, common_1.Get)(':name'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'Get queue status and depths' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "getQueue", null);
__decorate([
    (0, common_1.Post)(':name/pause'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Pause a queue from dispatching to consumers' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "pauseQueue", null);
__decorate([
    (0, common_1.Post)(':name/resume'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Resume message processing on a queue' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "resumeQueue", null);
__decorate([
    (0, common_1.Post)(':name/purge'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Purge all waiting jobs from queue' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "purgeQueue", null);
__decorate([
    (0, common_1.Delete)(':name'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Permanently delete queue and obliterate BullMQ storage' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiQueuesController.prototype, "deleteQueue", null);
exports.VaatiQueuesController = VaatiQueuesController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Queue Management'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/queues'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [queue_repository_1.QueueRepository,
        vaati_queue_service_1.VaatiQueueService,
        audit_log_repository_1.AuditLogRepository])
], VaatiQueuesController);
//# sourceMappingURL=vaati.queues.controller.js.map