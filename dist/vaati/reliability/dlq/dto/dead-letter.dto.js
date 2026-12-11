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
exports.BulkReplayDeadLetterDto = exports.ReplayDeadLetterDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class ReplayDeadLetterDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { targetExchange: { required: false, type: () => String }, targetRoutingKey: { required: false, type: () => String } };
    }
}
exports.ReplayDeadLetterDto = ReplayDeadLetterDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Target exchange to re-drive message to (defaults to original exchange)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReplayDeadLetterDto.prototype, "targetExchange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Target routing key (defaults to original routing key)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReplayDeadLetterDto.prototype, "targetRoutingKey", void 0);
class BulkReplayDeadLetterDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { queue: { required: false, type: () => String }, failurePattern: { required: false, type: () => String }, limit: { required: false, type: () => Number, minimum: 1, maximum: 500 } };
    }
}
exports.BulkReplayDeadLetterDto = BulkReplayDeadLetterDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Filter dead letters by original queue' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BulkReplayDeadLetterDto.prototype, "queue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Filter dead letters by substring match in failure reason' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BulkReplayDeadLetterDto.prototype, "failurePattern", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 50, description: 'Maximum dead letters to replay in batch' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(500),
    __metadata("design:type", Number)
], BulkReplayDeadLetterDto.prototype, "limit", void 0);
//# sourceMappingURL=dead-letter.dto.js.map