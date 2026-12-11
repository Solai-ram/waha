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
exports.UpdateTenantQuotasDto = exports.UpdateTenantStatusDto = exports.CreateTenantDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const vaati_types_1 = require("../types/vaati.types");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateTenantDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, status: { required: false, enum: require("../types/vaati.types").VaatiTenantStatus }, rateLimitPerMinute: { required: false, type: () => Number, minimum: 1, maximum: 1000000 }, maxQueues: { required: false, type: () => Number, minimum: 1 }, maxPayloadBytes: { required: false, type: () => Number, minimum: 1024 } };
    }
}
exports.CreateTenantDto = CreateTenantDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the tenant (e.g. hospital-001, hrms-prod)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTenantDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human readable name of the tenant' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTenantDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: vaati_types_1.VaatiTenantStatus, default: vaati_types_1.VaatiTenantStatus.ACTIVE }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(vaati_types_1.VaatiTenantStatus),
    __metadata("design:type", String)
], CreateTenantDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Allowed published messages per minute', default: 6000 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000000),
    __metadata("design:type", Number)
], CreateTenantDto.prototype, "rateLimitPerMinute", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum allowed queues for this tenant', default: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateTenantDto.prototype, "maxQueues", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum allowed message payload in bytes', default: 10485760 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1024),
    __metadata("design:type", Number)
], CreateTenantDto.prototype, "maxPayloadBytes", void 0);
class UpdateTenantStatusDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: true, enum: require("../types/vaati.types").VaatiTenantStatus } };
    }
}
exports.UpdateTenantStatusDto = UpdateTenantStatusDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: vaati_types_1.VaatiTenantStatus }),
    (0, class_validator_1.IsEnum)(vaati_types_1.VaatiTenantStatus),
    __metadata("design:type", String)
], UpdateTenantStatusDto.prototype, "status", void 0);
class UpdateTenantQuotasDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { rateLimitPerMinute: { required: false, type: () => Number, minimum: 1 }, maxQueues: { required: false, type: () => Number, minimum: 1 }, maxPayloadBytes: { required: false, type: () => Number, minimum: 1024 } };
    }
}
exports.UpdateTenantQuotasDto = UpdateTenantQuotasDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateTenantQuotasDto.prototype, "rateLimitPerMinute", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateTenantQuotasDto.prototype, "maxQueues", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1024),
    __metadata("design:type", Number)
], UpdateTenantQuotasDto.prototype, "maxPayloadBytes", void 0);
//# sourceMappingURL=tenant.dto.js.map