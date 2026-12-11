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
exports.VaatiExchangesController = void 0;
const openapi = require("@nestjs/swagger");
const crypto = require("node:crypto");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const exchange_dto_1 = require("../dto/exchange.dto");
const audit_log_repository_1 = require("../repositories/audit-log.repository");
const binding_repository_1 = require("../repositories/binding.repository");
const exchange_repository_1 = require("../repositories/exchange.repository");
const queue_repository_1 = require("../repositories/queue.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiExchangesController = class VaatiExchangesController {
    constructor(exchangeRepo, queueRepo, bindingRepo, auditRepo) {
        this.exchangeRepo = exchangeRepo;
        this.queueRepo = queueRepo;
        this.bindingRepo = bindingRepo;
        this.auditRepo = auditRepo;
    }
    async declareExchange(dto, auth) {
        const exchange = await this.exchangeRepo.declare({
            id: `ex_${crypto.randomUUID()}`,
            tenantId: auth.tenantId,
            name: dto.name,
            type: dto.type,
            durable: dto.durable,
            autoDelete: dto.autoDelete,
        });
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'EXCHANGE_DECLARED',
            resourceType: 'EXCHANGE',
            resourceId: exchange.name,
            details: { type: exchange.type },
        });
        return exchange;
    }
    async listExchanges(auth) {
        return await this.exchangeRepo.findByTenant(auth.tenantId);
    }
    async getExchange(name, auth) {
        const exchange = await this.exchangeRepo.findByName(auth.tenantId, name);
        if (!exchange) {
            throw new common_1.NotFoundException(`Exchange ${name} not found`);
        }
        const bindings = await this.bindingRepo.findByExchange(auth.tenantId, name);
        return Object.assign(Object.assign({}, exchange), { bindings: bindings });
    }
    async deleteExchange(name, auth) {
        const deleted = await this.exchangeRepo.delete(auth.tenantId, name);
        if (!deleted) {
            throw new common_1.NotFoundException(`Exchange ${name} not found`);
        }
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'EXCHANGE_DELETED',
            resourceType: 'EXCHANGE',
            resourceId: name,
        });
        return { success: true, message: `Exchange ${name} deleted` };
    }
    async bindQueue(name, dto, auth) {
        var _a;
        const exchange = await this.exchangeRepo.findByName(auth.tenantId, name);
        if (!exchange) {
            throw new common_1.NotFoundException(`Exchange ${name} not found`);
        }
        const queue = await this.queueRepo.findByName(auth.tenantId, dto.queueName);
        if (!queue) {
            throw new common_1.NotFoundException(`Queue ${dto.queueName} not found`);
        }
        const binding = await this.bindingRepo.bind({
            id: `bind_${crypto.randomUUID()}`,
            tenantId: auth.tenantId,
            exchangeName: name,
            queueName: dto.queueName,
            bindingKey: (_a = dto.bindingKey) !== null && _a !== void 0 ? _a : '',
            headerRules: dto.headerRules,
        });
        await this.auditRepo.log({
            tenantId: auth.tenantId,
            actorId: auth.actorId,
            actorRole: auth.actorRole,
            action: 'QUEUE_BOUND',
            resourceType: 'BINDING',
            resourceId: `${name}->${dto.queueName}`,
            details: { bindingKey: binding.bindingKey },
        });
        return binding;
    }
    async getBindings(name, auth) {
        return await this.bindingRepo.findByExchange(auth.tenantId, name);
    }
    async unbindQueue(name, queueName, auth, bindingKey) {
        const success = await this.bindingRepo.unbind(auth.tenantId, name, queueName, bindingKey !== null && bindingKey !== void 0 ? bindingKey : '');
        return { success: success };
    }
};
exports.VaatiExchangesController = VaatiExchangesController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Declare a message exchange (DIRECT, TOPIC, FANOUT, HEADERS)' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [exchange_dto_1.DeclareExchangeDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "declareExchange", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'List all exchanges for active tenant' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "listExchanges", null);
__decorate([
    (0, common_1.Get)(':name'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'Get details and bindings for an exchange' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "getExchange", null);
__decorate([
    (0, common_1.Delete)(':name'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'Delete an exchange and its bindings' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "deleteExchange", null);
__decorate([
    (0, common_1.Post)(':name/bindings'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Bind a queue to this exchange with a routing key / pattern' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, exchange_dto_1.BindQueueDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "bindQueue", null);
__decorate([
    (0, common_1.Get)(':name/bindings'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'List all queue bindings for an exchange' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "getBindings", null);
__decorate([
    (0, common_1.Delete)(':name/bindings/:queue'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiQuery)({ name: 'bindingKey', required: false }),
    (0, swagger_1.ApiOperation)({ summary: 'Unbind a queue from an exchange' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('name')),
    __param(1, (0, common_1.Param)('queue')),
    __param(2, (0, decorators_1.CurrentVaatiAuth)()),
    __param(3, (0, common_1.Query)('bindingKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, String]),
    __metadata("design:returntype", Promise)
], VaatiExchangesController.prototype, "unbindQueue", null);
exports.VaatiExchangesController = VaatiExchangesController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Exchange Management'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/exchanges'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [exchange_repository_1.ExchangeRepository,
        queue_repository_1.QueueRepository,
        binding_repository_1.BindingRepository,
        audit_log_repository_1.AuditLogRepository])
], VaatiExchangesController);
//# sourceMappingURL=vaati.exchanges.controller.js.map