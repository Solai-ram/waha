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
exports.PasskeyConfirmationResponse = exports.PasskeyChallenge = exports.PasskeyAllowedCredential = exports.PasskeyAssertionRequest = exports.PasskeyAssertionResponseData = exports.PairingCodeResponse = exports.RequestCodeRequest = exports.QRCodeValue = exports.QRCodeQuery = exports.QRCodeFormat = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
var QRCodeFormat;
(function (QRCodeFormat) {
    QRCodeFormat["IMAGE"] = "image";
    QRCodeFormat["RAW"] = "raw";
})(QRCodeFormat || (exports.QRCodeFormat = QRCodeFormat = {}));
class QRCodeQuery {
    constructor() {
        this.format = QRCodeFormat.IMAGE;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { format: { required: true, default: QRCodeFormat.IMAGE, enum: require("./auth.dto").QRCodeFormat } };
    }
}
exports.QRCodeQuery = QRCodeQuery;
class QRCodeValue {
    static _OPENAPI_METADATA_FACTORY() {
        return { value: { required: true, type: () => String } };
    }
}
exports.QRCodeValue = QRCodeValue;
class RequestCodeRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { phoneNumber: { required: true, type: () => String }, method: { required: true, type: () => String } };
    }
}
exports.RequestCodeRequest = RequestCodeRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Mobile phone number in international format',
        example: '12132132130',
    }),
    __metadata("design:type", String)
], RequestCodeRequest.prototype, "phoneNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'How would you like to receive the one time code for registration? |sms|voice. Leave empty for Web pairing.',
        example: null,
        required: false,
    }),
    __metadata("design:type", String)
], RequestCodeRequest.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", String)
], RequestCodeRequest.prototype, "localeLanguage", void 0);
__decorate([
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", String)
], RequestCodeRequest.prototype, "localeCountry", void 0);
class PairingCodeResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: true, type: () => String } };
    }
}
exports.PairingCodeResponse = PairingCodeResponse;
class PasskeyAssertionResponseData {
    static _OPENAPI_METADATA_FACTORY() {
        return { clientDataJSON: { required: true, type: () => String }, authenticatorData: { required: true, type: () => String }, signature: { required: true, type: () => String }, userHandle: { required: false, type: () => String } };
    }
}
exports.PasskeyAssertionResponseData = PasskeyAssertionResponseData;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded clientDataJSON from the authenticator.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "clientDataJSON", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded authenticatorData from the authenticator.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "authenticatorData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded signature from the authenticator.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "signature", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded user handle, if returned by the authenticator.',
        required: false,
    }),
    __metadata("design:type", String)
], PasskeyAssertionResponseData.prototype, "userHandle", void 0);
class PasskeyAssertionRequest {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, rawId: { required: true, type: () => String }, type: { required: true, type: () => String }, response: { required: true, type: () => require("./auth.dto").PasskeyAssertionResponseData } };
    }
}
exports.PasskeyAssertionRequest = PasskeyAssertionRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Credential ID, as returned by navigator.credentials.get().toJSON().',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded raw credential ID.',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "rawId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Always "public-key".',
        example: 'public-key',
    }),
    __metadata("design:type", String)
], PasskeyAssertionRequest.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: PasskeyAssertionResponseData }),
    __metadata("design:type", PasskeyAssertionResponseData)
], PasskeyAssertionRequest.prototype, "response", void 0);
class PasskeyAllowedCredential {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, type: { required: true, type: () => String }, transports: { required: false, type: () => [String] } };
    }
}
exports.PasskeyAllowedCredential = PasskeyAllowedCredential;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded credential ID.',
    }),
    __metadata("design:type", String)
], PasskeyAllowedCredential.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Always "public-key".',
        example: 'public-key',
    }),
    __metadata("design:type", String)
], PasskeyAllowedCredential.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Authenticator transports the credential supports.',
        example: ['internal', 'hybrid'],
        required: false,
    }),
    __metadata("design:type", Array)
], PasskeyAllowedCredential.prototype, "transports", void 0);
class PasskeyChallenge {
    static _OPENAPI_METADATA_FACTORY() {
        return { challenge: { required: true, type: () => String }, timeout: { required: true, type: () => Number }, rpId: { required: true, type: () => String }, allowCredentials: { required: true, type: () => [require("./auth.dto").PasskeyAllowedCredential] }, userVerification: { required: true, type: () => String }, extensions: { required: false, type: () => Object } };
    }
}
exports.PasskeyChallenge = PasskeyChallenge;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base64url-encoded challenge to sign.',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "challenge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'How long the challenge is valid for, in milliseconds.',
        example: 60000,
    }),
    __metadata("design:type", Number)
], PasskeyChallenge.prototype, "timeout", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Relying party ID.',
        example: 'web.whatsapp.com',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "rpId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PasskeyAllowedCredential] }),
    __metadata("design:type", Array)
], PasskeyChallenge.prototype, "allowCredentials", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'required',
    }),
    __metadata("design:type", String)
], PasskeyChallenge.prototype, "userVerification", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'WebAuthn extensions requested by WhatsApp.',
        required: false,
    }),
    __metadata("design:type", Object)
], PasskeyChallenge.prototype, "extensions", void 0);
class PasskeyConfirmationResponse {
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: true, type: () => String } };
    }
}
exports.PasskeyConfirmationResponse = PasskeyConfirmationResponse;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code the user must verify against the one shown on their phone.',
        example: '1234',
    }),
    __metadata("design:type", String)
], PasskeyConfirmationResponse.prototype, "code", void 0);
//# sourceMappingURL=auth.dto.js.map