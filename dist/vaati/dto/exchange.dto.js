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
exports.BindQueueDto = exports.DeclareExchangeDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const vaati_types_1 = require("../types/vaati.types");
const class_validator_1 = require("class-validator");
class DeclareExchangeDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, type: { required: true, enum: require("../types/vaati.types").VaatiExchangeType }, durable: { required: false, type: () => Boolean }, autoDelete: { required: false, type: () => Boolean } };
    }
}
exports.DeclareExchangeDto = DeclareExchangeDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exchange name (e.g. hospital.events, notifications.fanout)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DeclareExchangeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: vaati_types_1.VaatiExchangeType, default: vaati_types_1.VaatiExchangeType.TOPIC }),
    (0, class_validator_1.IsEnum)(vaati_types_1.VaatiExchangeType),
    __metadata("design:type", String)
], DeclareExchangeDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DeclareExchangeDto.prototype, "durable", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DeclareExchangeDto.prototype, "autoDelete", void 0);
class BindQueueDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { queueName: { required: true, type: () => String }, bindingKey: { required: false, type: () => String }, headerRules: { required: false, type: () => Object } };
    }
}
exports.BindQueueDto = BindQueueDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Target queue name to bind' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BindQueueDto.prototype, "queueName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: '', description: 'Binding key / topic pattern (e.g. lab.*, hospital.#)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BindQueueDto.prototype, "bindingKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Headers match rules for HEADERS exchanges', default: {} }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], BindQueueDto.prototype, "headerRules", void 0);
//# sourceMappingURL=exchange.dto.js.map