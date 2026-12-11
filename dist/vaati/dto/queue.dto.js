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
exports.DeclareQueueDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class DeclareQueueDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, durable: { required: false, type: () => Boolean }, priority: { required: false, type: () => Boolean }, maxAttempts: { required: false, type: () => Number, minimum: 1, maximum: 25 }, messageTtlMs: { required: false, type: () => Number }, deadLetterExchange: { required: false, type: () => String }, deadLetterRoutingKey: { required: false, type: () => String }, concurrencyLimit: { required: false, type: () => Number, minimum: 1, maximum: 1000 } };
    }
}
exports.DeclareQueueDto = DeclareQueueDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique queue name (e.g. lis.orders.queue, pacs.imaging.high)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], DeclareQueueDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DeclareQueueDto.prototype, "durable", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: false, description: 'Enable priority levels 1-10' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DeclareQueueDto.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 5, description: 'Max retry attempts before forwarding to dead-letter queue' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(25),
    __metadata("design:type", Number)
], DeclareQueueDto.prototype, "maxAttempts", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 86400000, description: 'Queue TTL in milliseconds' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], DeclareQueueDto.prototype, "messageTtlMs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Dead letter exchange for rejected/failed messages' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeclareQueueDto.prototype, "deadLetterExchange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Dead letter routing key' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeclareQueueDto.prototype, "deadLetterRoutingKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 50, description: 'Concurrent worker jobs processing limit' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], DeclareQueueDto.prototype, "concurrencyLimit", void 0);
//# sourceMappingURL=queue.dto.js.map