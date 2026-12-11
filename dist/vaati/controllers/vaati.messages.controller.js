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
exports.VaatiMessagesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const publisher_dto_1 = require("../broker/publisher/publisher.dto");
const vaati_publisher_service_1 = require("../broker/publisher/vaati-publisher.service");
const message_repository_1 = require("../repositories/message.repository");
const vaati_types_1 = require("../types/vaati.types");
let VaatiMessagesController = class VaatiMessagesController {
    constructor(publisherService, messageRepo) {
        this.publisherService = publisherService;
        this.messageRepo = messageRepo;
    }
    async publish(dto, auth) {
        return await this.publisherService.publish(dto, auth);
    }
    async getMessage(id, auth) {
        const msg = await this.messageRepo.findById(auth.tenantId, id);
        if (!msg) {
            throw new common_1.NotFoundException(`Message ${id} not found`);
        }
        return msg;
    }
};
exports.VaatiMessagesController = VaatiMessagesController;
__decorate([
    (0, common_1.Post)('publish'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Publish an event or message to an exchange with AMQP routing' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [publisher_dto_1.PublishMessageDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiMessagesController.prototype, "publish", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'Inspect message lifecycle state, payload, and retry attempts' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiMessagesController.prototype, "getMessage", null);
exports.VaatiMessagesController = VaatiMessagesController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Message Broker & Publishing'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/messages'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [vaati_publisher_service_1.VaatiPublisherService,
        message_repository_1.MessageRepository])
], VaatiMessagesController);
//# sourceMappingURL=vaati.messages.controller.js.map