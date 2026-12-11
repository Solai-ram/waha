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
exports.MediaS3StorageFactory = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const common_1 = require("@nestjs/common");
const MediaStorageFactory_1 = require("../MediaStorageFactory");
const MediaS3Storage_1 = require("./MediaS3Storage");
const MediaS3StorageConfig_1 = require("./MediaS3StorageConfig");
const MediaS3UrlResolver_1 = require("./MediaS3UrlResolver");
let MediaS3StorageFactory = class MediaS3StorageFactory extends MediaStorageFactory_1.MediaStorageFactory {
    constructor(s3client, s3config, s3url) {
        super();
        this.s3client = s3client;
        this.s3config = s3config;
        this.s3url = s3url;
        this.defaultBucket = this.s3config.bucket;
    }
    async build(name, logger) {
        return new MediaS3Storage_1.MediaS3Storage(this.s3client, this.s3url, this.defaultBucket, logger);
    }
};
exports.MediaS3StorageFactory = MediaS3StorageFactory;
exports.MediaS3StorageFactory = MediaS3StorageFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [client_s3_1.S3Client,
        MediaS3StorageConfig_1.MediaS3StorageConfig,
        MediaS3UrlResolver_1.MediaS3UrlResolver])
], MediaS3StorageFactory);
//# sourceMappingURL=MediaS3StorageFactory.js.map