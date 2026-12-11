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
exports.WAHAHealthCheckServiceCore = void 0;
const common_1 = require("@nestjs/common");
const terminus_1 = require("@nestjs/terminus");
const MediaLocalStorageConfig_1 = require("../media/local/MediaLocalStorageConfig");
const path = require("path");
const config_service_1 = require("../../config.service");
const manager_abc_1 = require("../abc/manager.abc");
const WAHAHealthCheckService_1 = require("../abc/WAHAHealthCheckService");
const LocalStore_1 = require("../storage/LocalStore");
const MongoStore_1 = require("../storage/mongo/MongoStore");
const CheckFreeDiskSpaceIndicator_1 = require("./CheckFreeDiskSpaceIndicator");
const MongoStoreHealthIndicator_1 = require("./MongoStoreHealthIndicator");
const MB = 1024 * 1024;
let WAHAHealthCheckServiceCore = class WAHAHealthCheckServiceCore extends WAHAHealthCheckService_1.WAHAHealthCheckService {
    constructor(sessionManager, health, config, mongoStoreHealthIndicator, checkFreeDiskSpaceIndicator, mediaLocalStorageConfig) {
        super(sessionManager, health, config);
        this.sessionManager = sessionManager;
        this.health = health;
        this.config = config;
        this.mongoStoreHealthIndicator = mongoStoreHealthIndicator;
        this.checkFreeDiskSpaceIndicator = checkFreeDiskSpaceIndicator;
        this.mediaLocalStorageConfig = mediaLocalStorageConfig;
    }
    check() {
        const indicators = this.getIndicators();
        return this.health.check(indicators);
    }
    getIndicators() {
        const indicators = [
            () => this.checkFreeDiskSpaceIndicator.check('mediaFiles.space', {
                path: path.resolve(this.mediaLocalStorageConfig.filesFolder),
                thresholdBytes: this.config.getHealthMediaFilesThreshold() * MB,
            }),
        ];
        if (this.sessionManager.store instanceof LocalStore_1.LocalStore) {
            indicators.push(() => this.checkFreeDiskSpaceIndicator.check('sessionsFiles.space', {
                path: path.resolve(this.sessionManager.store.getBaseDirectory()),
                thresholdBytes: this.config.getHealthSessionFilesThreshold() * MB,
            }));
        }
        if (this.sessionManager.store instanceof MongoStore_1.MongoStore) {
            indicators.push(() => this.mongoStoreHealthIndicator.check('mongodb', this.sessionManager.store, { timeout: this.config.getHealthMongoTimeout() }));
        }
        return indicators;
    }
};
exports.WAHAHealthCheckServiceCore = WAHAHealthCheckServiceCore;
exports.WAHAHealthCheckServiceCore = WAHAHealthCheckServiceCore = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [manager_abc_1.SessionManager,
        terminus_1.HealthCheckService,
        config_service_1.WhatsappConfigService,
        MongoStoreHealthIndicator_1.MongoStoreHealthIndicator,
        CheckFreeDiskSpaceIndicator_1.CheckFreeDiskSpaceIndicator,
        MediaLocalStorageConfig_1.MediaLocalStorageConfig])
], WAHAHealthCheckServiceCore);
//# sourceMappingURL=WAHAHealthCheckServiceCore.js.map