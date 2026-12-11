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
exports.MediaPsqlStorageFactory = void 0;
const common_1 = require("@nestjs/common");
const EngineConfigService_1 = require("../../config/EngineConfigService");
const MediaPsqlStorage_1 = require("./MediaPsqlStorage");
const MediaPsqlStorageConfig_1 = require("./MediaPsqlStorageConfig");
const PsqlConnectionConfig_1 = require("../../storage/psql/PsqlConnectionConfig");
const PsqlStore_1 = require("../../storage/psql/PsqlStore");
const config_1 = require("../../../config");
const version_1 = require("../../../version");
let MediaPsqlStorageFactory = class MediaPsqlStorageFactory {
    constructor(psqlConfig, engineConfigService) {
        this.engineConfigService = engineConfigService;
        const config = (0, PsqlConnectionConfig_1.parsePsql)(psqlConfig.databaseUrl);
        const engine = (0, version_1.getEngineName)();
        config.application_name = `WAHA(${engine}) ${version_1.VERSION.version} - Media`;
        this.store = new PsqlStore_1.PsqlStore(config, (0, config_1.getNamespace)(), (0, config_1.getSessionNamespace)());
        this.filesURL = psqlConfig.filesURL;
    }
    async build(name, logger, init = true) {
        if (init && name !== 'all') {
            await this.store.init(name);
        }
        let knex;
        if (name === 'all') {
            knex = this.store.knex;
        }
        else {
            const suffix = init ? 'Session' : 'Fetch';
            knex = this.store.buildSessionKnex(name, suffix);
        }
        return new MediaPsqlStorage_1.MediaPsqlStorage(knex, this.filesURL, logger);
    }
    async onApplicationShutdown(signal) {
        await this.store.close();
    }
};
exports.MediaPsqlStorageFactory = MediaPsqlStorageFactory;
exports.MediaPsqlStorageFactory = MediaPsqlStorageFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [MediaPsqlStorageConfig_1.MediaPsqlStorageConfig,
        EngineConfigService_1.EngineConfigService])
], MediaPsqlStorageFactory);
//# sourceMappingURL=MediaPsqlStorageFactory.js.map