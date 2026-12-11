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
exports.PsqlFilesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const MediaPsqlStorageFactory_1 = require("../MediaPsqlStorageFactory");
const PsqlCode_1 = require("../../../storage/psql/PsqlCode");
const nestjs_pino_1 = require("nestjs-pino");
const NodeCache = require("node-cache");
let PsqlFilesController = class PsqlFilesController {
    constructor(factory, logger) {
        this.factory = factory;
        this.logger = logger;
        this.storages = new NodeCache({
            stdTTL: 60,
            useClones: false,
        });
        this.storages.on('del', async (key, value) => {
            await value.close();
        });
    }
    async getStorage(session) {
        if (!this.storages.has(session)) {
            const logger = this.logger.logger.child({ session: session });
            const storage = await this.factory.build(session, logger, false);
            this.storages.set(session, storage);
        }
        this.storages.ttl(session);
        return this.storages.get(session);
    }
    async get(session, parts) {
        const filepath = parts.join('/');
        const storage = await this.getStorage(session);
        let data;
        try {
            data = await storage.fetch(filepath);
        }
        catch (err) {
            if (err.code === PsqlCode_1.PsqlCode.DATABASE_NOT_EXIST ||
                err.code === PsqlCode_1.PsqlCode.RELATION_NOT_FOUND) {
                throw new common_1.NotFoundException(`Session database or table not found: ${session}`);
            }
            throw err;
        }
        if (!data) {
            throw new common_1.NotFoundException(`File not found: ${filepath}`);
        }
        const filename = this.getFilename(filepath);
        return new common_1.StreamableFile(data.content, {
            disposition: `attachment; filename="${filename}"`,
        });
    }
    async delete(session, parts) {
        const filepath = parts.join('/');
        const storage = await this.getStorage(session);
        try {
            await storage.remove(filepath);
        }
        catch (err) {
            if (err.code === PsqlCode_1.PsqlCode.DATABASE_NOT_EXIST ||
                err.code === PsqlCode_1.PsqlCode.RELATION_NOT_FOUND) {
                return;
            }
            throw err;
        }
    }
    getFilename(filepath) {
        return filepath.split('/').pop();
    }
};
exports.PsqlFilesController = PsqlFilesController;
__decorate([
    (0, common_1.Get)(':session/*parts'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get file',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Param)('parts')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], PsqlFilesController.prototype, "get", null);
__decorate([
    (0, common_1.Delete)(':session/*parts'),
    (0, swagger_1.ApiOperation)({
        summary: 'Delete file',
    }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('session')),
    __param(1, (0, common_1.Param)('parts')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array]),
    __metadata("design:returntype", Promise)
], PsqlFilesController.prototype, "delete", null);
exports.PsqlFilesController = PsqlFilesController = __decorate([
    (0, swagger_1.ApiSecurity)('api_key'),
    (0, common_1.Controller)('api/files'),
    (0, swagger_1.ApiTags)('🗄️ Storage'),
    __metadata("design:paramtypes", [MediaPsqlStorageFactory_1.MediaPsqlStorageFactory,
        nestjs_pino_1.PinoLogger])
], PsqlFilesController);
//# sourceMappingURL=psql.files.controller.js.map