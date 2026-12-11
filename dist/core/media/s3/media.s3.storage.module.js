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
exports.MediaS3StorageModule = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const common_1 = require("@nestjs/common");
const config_service_1 = require("../../../config.service");
const MediaStorageFactory_1 = require("../MediaStorageFactory");
const s3_proxy_controller_1 = require("./api/s3.proxy.controller");
const MediaS3StorageConfig_1 = require("./MediaS3StorageConfig");
const MediaS3StorageFactory_1 = require("./MediaS3StorageFactory");
const MediaS3UrlResolver_1 = require("./MediaS3UrlResolver");
const http_paths_module_1 = require("../../../plugins/http.paths.module");
const HttpPathsService_1 = require("../../../plugins/HttpPathsService");
let MediaS3StorageModule = class MediaS3StorageModule {
    constructor(httpPaths) {
        httpPaths.register({
            prefix: '/api/s3/',
            include: { accessLog: false, metrics: false },
        });
    }
};
exports.MediaS3StorageModule = MediaS3StorageModule;
exports.MediaS3StorageModule = MediaS3StorageModule = __decorate([
    (0, common_1.Module)({
        imports: [http_paths_module_1.HttpPathsModule],
        providers: [
            {
                provide: client_s3_1.S3Client,
                inject: [MediaS3StorageConfig_1.MediaS3StorageConfig],
                useFactory: (s3config) => {
                    return new client_s3_1.S3Client(s3config.s3ClientConfig);
                },
            },
            {
                provide: MediaStorageFactory_1.MediaStorageFactory,
                useClass: MediaS3StorageFactory_1.MediaS3StorageFactory,
            },
            config_service_1.WhatsappConfigService,
            MediaS3StorageConfig_1.MediaS3StorageConfig,
            {
                provide: MediaS3UrlResolver_1.MediaS3UrlResolver,
                inject: [MediaS3StorageConfig_1.MediaS3StorageConfig, config_service_1.WhatsappConfigService, client_s3_1.S3Client],
                useFactory: (s3config, config, s3client) => {
                    if (s3config.s3ProxyFiles) {
                        return new MediaS3UrlResolver_1.S3ProxyUrl(config);
                    }
                    return new MediaS3UrlResolver_1.S3Url(s3client);
                },
            },
        ],
        exports: [MediaStorageFactory_1.MediaStorageFactory],
        controllers: [s3_proxy_controller_1.S3ProxyController],
    }),
    __metadata("design:paramtypes", [HttpPathsService_1.HttpPathsService])
], MediaS3StorageModule);
//# sourceMappingURL=media.s3.storage.module.js.map