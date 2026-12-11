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
exports.S3ProxyController = void 0;
const openapi = require("@nestjs/swagger");
const client_s3_1 = require("@aws-sdk/client-s3");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const MediaS3StorageConfig_1 = require("../MediaS3StorageConfig");
let S3ProxyController = class S3ProxyController {
    constructor(s3client, s3config) {
        this.s3client = s3client;
        this.enabled = s3config.s3ProxyFiles;
    }
    async get(bucket, parts) {
        if (!this.enabled) {
            throw new common_1.NotFoundException('S3 proxy is disabled');
        }
        const key = parts.join('/');
        const filename = this.getS3Filename(key);
        let stream;
        try {
            stream = await this.getS3Stream(bucket, key);
        }
        catch (error) {
            if (error.name === 'NoSuchKey') {
                throw new common_1.NotFoundException(`File not found: ${key}`);
            }
            throw error;
        }
        return new common_1.StreamableFile(stream, {
            disposition: `attachment; filename="${filename}"`,
        });
    }
    async getS3Stream(bucket, key) {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: bucket,
            Key: key,
        });
        const response = await this.s3client.send(command);
        return response.Body;
    }
    getS3Filename(key) {
        return key.split('/').pop();
    }
};
exports.S3ProxyController = S3ProxyController;
__decorate([
    (0, common_1.Get)(':bucket/*parts'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get files from S3',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('bucket')),
    __param(1, (0, common_1.Param)('parts')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], S3ProxyController.prototype, "get", null);
exports.S3ProxyController = S3ProxyController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/s3'),
    (0, swagger_1.ApiTags)('🗄️ Storage'),
    __metadata("design:paramtypes", [client_s3_1.S3Client,
        MediaS3StorageConfig_1.MediaS3StorageConfig])
], S3ProxyController);
//# sourceMappingURL=s3.proxy.controller.js.map