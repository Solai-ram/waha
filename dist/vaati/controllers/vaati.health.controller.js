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
exports.VaatiHealthController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../auth/decorators");
const vaati_config_1 = require("../config/vaati.config");
const vaati_database_1 = require("../database/vaati.database");
let VaatiHealthController = class VaatiHealthController {
    constructor(config, db) {
        this.config = config;
        this.db = db;
    }
    async getHealth() {
        let dbStatus = 'UP';
        let dbError = null;
        try {
            await this.db.knex.raw('SELECT 1');
        }
        catch (err) {
            dbStatus = 'DOWN';
            dbError = err.message;
        }
        const memoryUsage = process.memoryUsage();
        return {
            status: dbStatus === 'UP' ? 'ok' : 'degraded',
            platform: 'VAATI 2.0 Distributed Messaging & Orchestration',
            timestamp: new Date().toISOString(),
            uptimeSeconds: Math.floor(process.uptime()),
            database: {
                status: dbStatus,
                type: this.config.databaseType,
                error: dbError,
            },
            memory: {
                rssBytes: memoryUsage.rss,
                heapUsedBytes: memoryUsage.heapUsed,
                heapTotalBytes: memoryUsage.heapTotal,
            },
        };
    }
    async getLiveness() {
        return {
            status: 'UP',
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString(),
        };
    }
    async getReadiness() {
        try {
            await this.db.knex.raw('SELECT 1');
            return {
                status: 'UP',
                database: 'UP',
                timestamp: new Date().toISOString(),
            };
        }
        catch (err) {
            throw new common_1.ServiceUnavailableException({
                statusCode: common_1.HttpStatus.SERVICE_UNAVAILABLE,
                status: 'DOWN',
                database: 'DOWN',
                error: err.message,
            });
        }
    }
};
exports.VaatiHealthController = VaatiHealthController;
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.PublicVaatiRoute)(),
    (0, swagger_1.ApiOperation)({ summary: 'Check VAATI broker engine health and subsystem statuses' }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VaatiHealthController.prototype, "getHealth", null);
__decorate([
    (0, common_1.Get)('liveness'),
    (0, decorators_1.PublicVaatiRoute)(),
    (0, swagger_1.ApiOperation)({ summary: 'Kubernetes/Docker container liveness probe' }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VaatiHealthController.prototype, "getLiveness", null);
__decorate([
    (0, common_1.Get)('readiness'),
    (0, decorators_1.PublicVaatiRoute)(),
    (0, swagger_1.ApiOperation)({ summary: 'Kubernetes/Docker container readiness probe' }),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VaatiHealthController.prototype, "getReadiness", null);
exports.VaatiHealthController = VaatiHealthController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Health & Diagnostics'),
    (0, common_1.Controller)('api/v1/health'),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        vaati_database_1.VaatiDatabaseService])
], VaatiHealthController);
//# sourceMappingURL=vaati.health.controller.js.map