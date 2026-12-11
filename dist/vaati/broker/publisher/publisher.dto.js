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
exports.PublishMessageDto = exports.PublishOptionsDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class PublishOptionsDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { persistent: { required: false, type: () => Boolean }, priority: { required: false, type: () => Number, minimum: 0, maximum: 10 }, ttl: { required: false, type: () => Number, minimum: 100 }, maxAttempts: { required: false, type: () => Number, minimum: 1, maximum: 20 }, delay: { required: false, type: () => Number, minimum: 0 }, mandatory: { required: false, type: () => Boolean } };
    }
}
exports.PublishOptionsDto = PublishOptionsDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true, description: 'Store message durably in transactional outbox' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PublishOptionsDto.prototype, "persistent", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 0, description: 'Message priority level (1-10)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], PublishOptionsDto.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Message Time-To-Live in milliseconds' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(100),
    __metadata("design:type", Number)
], PublishOptionsDto.prototype, "ttl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 5, description: 'Maximum processing attempts before DLQ' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(20),
    __metadata("design:type", Number)
], PublishOptionsDto.prototype, "maxAttempts", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 0, description: 'Delayed delivery offset in milliseconds' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], PublishOptionsDto.prototype, "delay", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: false, description: 'Reject if message cannot be routed to any bound queue' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PublishOptionsDto.prototype, "mandatory", void 0);
class PublishMessageDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { exchange: { required: true, type: () => String }, routingKey: { required: true, type: () => String }, tenantId: { required: false, type: () => String }, messageId: { required: false, type: () => String }, correlationId: { required: false, type: () => String }, causationId: { required: false, type: () => String }, idempotencyKey: { required: false, type: () => String }, headers: { required: false, type: () => Object }, payload: { required: true, type: () => Object }, options: { required: false, type: () => require("./publisher.dto").PublishOptionsDto } };
    }
}
exports.PublishMessageDto = PublishMessageDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Target exchange name (e.g. hospital.events)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "exchange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Routing key (e.g. lab.report.ready)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "routingKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Target tenant ID (defaults to authenticated tenant)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Unique message identifier (generated if omitted)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "messageId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Correlation ID across distributed workflow traces' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "correlationId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Causation ID of the triggering upstream message' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "causationId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Business idempotency key for exactly-once processing deduplication' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PublishMessageDto.prototype, "idempotencyKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Message metadata headers', default: {} }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], PublishMessageDto.prototype, "headers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Message body payload (JSON)' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], PublishMessageDto.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: PublishOptionsDto }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PublishOptionsDto),
    __metadata("design:type", PublishOptionsDto)
], PublishMessageDto.prototype, "options", void 0);
//# sourceMappingURL=publisher.dto.js.map