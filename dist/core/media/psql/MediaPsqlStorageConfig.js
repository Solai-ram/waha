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
exports.MediaPsqlStorageConfig = void 0;
const common_1 = require("@nestjs/common");
const config_service_1 = require("../../../config.service");
let MediaPsqlStorageConfig = class MediaPsqlStorageConfig {
    constructor(config) {
        this.config = config;
        this.filesUri = '/api/files';
    }
    get databaseUrl() {
        const url = this.config.get('WAHA_MEDIA_POSTGRESQL_URL');
        if (!url) {
            throw new Error('WAHA_MEDIA_POSTGRESQL_URL is required to use the PostgreSQL media storage');
        }
        return url;
    }
    get filesURL() {
        return `${this.config.baseUrl}${this.filesUri}/`;
    }
};
exports.MediaPsqlStorageConfig = MediaPsqlStorageConfig;
exports.MediaPsqlStorageConfig = MediaPsqlStorageConfig = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_service_1.WhatsappConfigService])
], MediaPsqlStorageConfig);
//# sourceMappingURL=MediaPsqlStorageConfig.js.map