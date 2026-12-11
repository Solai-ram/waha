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
exports.VaatiDeadLetterController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const WAHAValidationPipe_1 = require("../../nestjs/pipes/WAHAValidationPipe");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const dead_letter_dto_1 = require("../reliability/dlq/dto/dead-letter.dto");
const vaati_dead_letter_service_1 = require("../reliability/dlq/vaati-dead-letter.service");
const vaati_types_1 = require("../types/vaati.types");
let VaatiDeadLetterController = class VaatiDeadLetterController {
    constructor(dlqService) {
        this.dlqService = dlqService;
    }
    async listDeadLetters(auth, queue, replayed, limit, offset) {
        const isReplayed = replayed !== undefined ? replayed === 'true' : undefined;
        return await this.dlqService.listDeadLetters(auth.tenantId, {
            queue: queue,
            replayed: isReplayed,
            limit: limit ? parseInt(limit, 10) : 50,
            offset: offset ? parseInt(offset, 10) : 0,
        });
    }
    async getDeadLetter(id, auth) {
        return await this.dlqService.getDeadLetter(auth.tenantId, id);
    }
    async replayMessage(id, dto, auth) {
        return await this.dlqService.replayMessage(auth.tenantId, id, dto, auth);
    }
    async bulkReplay(dto, auth) {
        return await this.dlqService.bulkReplay(auth.tenantId, dto, auth);
    }
    async discard(id, auth) {
        return await this.dlqService.discard(auth.tenantId, id, auth);
    }
};
exports.VaatiDeadLetterController = VaatiDeadLetterController;
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.AUDITOR),
    (0, swagger_1.ApiQuery)({ name: 'queue', required: false, description: 'Filter by original queue name' }),
    (0, swagger_1.ApiQuery)({ name: 'replayed', required: false, description: 'Filter by replayed status (true/false)' }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, description: 'Pagination limit (default: 50)' }),
    (0, swagger_1.ApiQuery)({ name: 'offset', required: false, description: 'Pagination offset (default: 0)' }),
    (0, swagger_1.ApiOperation)({ summary: 'List and inspect failed messages in the Dead Letter Office' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __param(1, (0, common_1.Query)('queue')),
    __param(2, (0, common_1.Query)('replayed')),
    __param(3, (0, common_1.Query)('limit')),
    __param(4, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], VaatiDeadLetterController.prototype, "listDeadLetters", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR, vaati_types_1.VaatiRole.AUDITOR),
    (0, swagger_1.ApiOperation)({ summary: 'Get full forensic error details and original payload of a dead letter' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiDeadLetterController.prototype, "getDeadLetter", null);
__decorate([
    (0, common_1.Post)(':id/replay'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: '1-Click re-drive dead letter message back into broker' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dead_letter_dto_1.ReplayDeadLetterDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiDeadLetterController.prototype, "replayMessage", null);
__decorate([
    (0, common_1.Post)('bulk-replay'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, common_1.UsePipes)(new WAHAValidationPipe_1.WAHAValidationPipe()),
    (0, swagger_1.ApiOperation)({ summary: 'Bulk re-drive dead letter messages matching criteria' }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dead_letter_dto_1.BulkReplayDeadLetterDto, Object]),
    __metadata("design:returntype", Promise)
], VaatiDeadLetterController.prototype, "bulkReplay", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN),
    (0, swagger_1.ApiOperation)({ summary: 'Permanently discard dead letter message' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], VaatiDeadLetterController.prototype, "discard", null);
exports.VaatiDeadLetterController = VaatiDeadLetterController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Dead Letter Office'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/dead-letter'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [vaati_dead_letter_service_1.VaatiDeadLetterService])
], VaatiDeadLetterController);
//# sourceMappingURL=vaati.dead-letter.controller.js.map