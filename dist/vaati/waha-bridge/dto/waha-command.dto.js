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
exports.WahaSendCommandDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class WahaSendCommandDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { session: { required: false, type: () => String }, chatId: { required: true, type: () => String }, text: { required: false, type: () => String }, linkPreview: { required: false, type: () => Boolean }, poll: { required: false, type: () => ({ name: { required: true, type: () => String }, options: { required: true, type: () => [String] }, multipleAnswers: { required: false, type: () => Boolean } }) }, file: { required: false, type: () => ({ url: { required: false, type: () => String }, filename: { required: false, type: () => String }, mimetype: { required: false, type: () => String }, caption: { required: false, type: () => String } }) }, seen: { required: false, type: () => Boolean } };
    }
}
exports.WahaSendCommandDto = WahaSendCommandDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 'default', description: 'WhatsApp session identifier' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WahaSendCommandDto.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Target phone number or chat ID (e.g. 919551382296@c.us or group@g.us)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], WahaSendCommandDto.prototype, "chatId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Text content to send' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WahaSendCommandDto.prototype, "text", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true, description: 'Generate rich link preview card' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WahaSendCommandDto.prototype, "linkPreview", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Poll configuration object' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], WahaSendCommandDto.prototype, "poll", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'File attachment details' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], WahaSendCommandDto.prototype, "file", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: false, description: 'Mark chat as read' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WahaSendCommandDto.prototype, "seen", void 0);
//# sourceMappingURL=waha-command.dto.js.map