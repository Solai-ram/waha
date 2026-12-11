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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateApiKeyDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const vaati_types_1 = require("../types/vaati.types");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateApiKeyDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { tenantId: { required: true, type: () => String }, role: { required: true, enum: require("../types/vaati.types").VaatiRole }, allowedExchanges: { required: false, type: () => [String] }, allowedQueues: { required: false, type: () => [String] }, expiresAt: { required: false, type: () => Date } };
    }
}
exports.CreateApiKeyDto = CreateApiKeyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tenant ID that this API key belongs to' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateApiKeyDto.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: vaati_types_1.VaatiRole, default: vaati_types_1.VaatiRole.PUBLISHER }),
    (0, class_validator_1.IsEnum)(vaati_types_1.VaatiRole),
    __metadata("design:type", String)
], CreateApiKeyDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'List of allowed exchange patterns', default: ['*'] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateApiKeyDto.prototype, "allowedExchanges", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'List of allowed queue patterns', default: ['*'] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateApiKeyDto.prototype, "allowedQueues", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ISO expiration date string' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDate)(),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], CreateApiKeyDto.prototype, "expiresAt", void 0);
//# sourceMappingURL=api-key.dto.js.map