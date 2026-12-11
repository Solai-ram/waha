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
exports.VaatiConsumersController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const vaati_types_1 = require("../types/vaati.types");
const consumer_dto_1 = require("../workers/dto/consumer.dto");
const vaati_worker_coordinator_service_1 = require("../workers/vaati-worker-coordinator.service");
let VaatiConsumersController = class VaatiConsumersController {
    constructor(coordinator, auditRepo) {
        this.coordinator = coordinator;
        this.auditRepo = auditRepo;
    }
    async subscribe(dto, auth) {
        const sub = await this.coordinator.subscribe(auth.tenantId, dto.queueName, {
            targetWebhookUrl: dto.targetWebhookUrl,
            internalHandlerName: dto.internalHandlerName,
            concurrency: dto.concurrency,
        });
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'CONSUMER_SUBSCRIBED',
            resourceType: 'SUBSCRIPTION',
            resourceId: sub.id,
            details: { queueName: dto.queueName, webhook: dto.targetWebhookUrl },
        });
        return sub;
    }
    async listSubscriptions(auth) {
        return this.coordinator.getSubscriptions(auth.tenantId);
    }
    async unsubscribe(id, auth) {
        const success = await this.coordinator.unsubscribe(id);
        if (!success) {
            throw new common_1.NotFoundException(`Subscription ${id} not found`);
        }
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'CONSUMER_UNSUBSCRIBED',
            resourceType: 'SUBSCRIPTION',
            resourceId: id,
        });
        return { success: true, message: `Subscription ${id} removed` };
    }
};
exports.VaatiConsumersController = VaatiConsumersController;
__decorate([
    (0, common_1.Post)('subscribe'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.CONSUMER),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Subscribe a consumer / webhook to a queue' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [consumer_dto_1.SubscribeConsumerDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiConsumersController.prototype, "subscribe", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'List active consumer subscriptions for the tenant' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VaatiConsumersController.prototype, "listSubscriptions", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Unsubscribe consumer and close idle workers' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiConsumersController.prototype, "unsubscribe", null);
exports.VaatiConsumersController = VaatiConsumersController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Consumer Subscriptions'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/consumers'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [vaati_worker_coordinator_service_1.VaatiWorkerCoordinator,
        audit_log_repository_1.AuditLogRepository])
], VaatiConsumersController);
//# sourceMappingURL=vaati.consumers.controller.js.map