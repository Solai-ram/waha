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
exports.VaatiWahaController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const vaati_types_1 = require("../types/vaati.types");
const waha_command_dto_1 = require("../waha-bridge/dto/waha-command.dto");
const vaati_waha_bridge_service_1 = require("../waha-bridge/vaati-waha-bridge.service");
let VaatiWahaController = class VaatiWahaController {
    constructor(bridgeService) {
        this.bridgeService = bridgeService;
    }
    async send(dto, auth) {
        return await this.bridgeService.dispatchOutboundCommand(dto, auth);
    }
    async getStatus() {
        return this.bridgeService.getMetrics();
    }
};
exports.VaatiWahaController = VaatiWahaController;
__decorate([
    (0, common_1.Post)('send'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Asynchronously publish a WhatsApp message command via VAATI reliable broker' }),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [waha_command_dto_1.WahaSendCommandDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiWahaController.prototype, "send", null);
__decorate([
    (0, common_1.Get)('status'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.PUBLISHER, vaati_types_1.VaatiRole.CONSUMER),
    (0, swagger_1.ApiOperation)({ summary: 'Get WhatsApp bridge telemetry and topology metrics' }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VaatiWahaController.prototype, "getStatus", null);
exports.VaatiWahaController = VaatiWahaController = __decorate([
    (0, swagger_1.ApiTags)('VAATI WhatsApp Broker Bridge'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/waha'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [vaati_waha_bridge_service_1.VaatiWahaBridgeService])
], VaatiWahaController);
//# sourceMappingURL=vaati.waha.controller.js.map