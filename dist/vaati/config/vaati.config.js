"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiConfigService = void 0;
const common_1 = require("@nestjs/common");
const helpers_1 = require("../../helpers");
let VaatiConfigService = class VaatiConfigService {
    get isEnabled() {
        var _a;
        const rawValue = (_a = process.env.VAATI_ENABLED) !== null && _a !== void 0 ? _a : 'true';
        return (0, helpers_1.parseBool)(rawValue);
    }
    get databaseUrl() {
        var _a;
        const directUrl = (_a = process.env.VAATI_DATABASE_URL) !== null && _a !== void 0 ? _a : process.env.DATABASE_URL;
        if (directUrl) {
            return directUrl;
        }
        const sessionUrl = process.env.WHATSAPP_SESSIONS_POSTGRESQL_URL;
        if (sessionUrl) {
            return sessionUrl;
        }
        return '';
    }
    get databaseType() {
        const url = this.databaseUrl;
        if (url.startsWith('postgres://') || url.startsWith('postgresql://')) {
            return 'pg';
        }
        return 'better-sqlite3';
    }
    get sqliteFilePath() {
        var _a;
        return (_a = process.env.VAATI_SQLITE_PATH) !== null && _a !== void 0 ? _a : './sessions/vaati.sqlite';
    }
    get redisUrl() {
        var _a, _b;
        return (_b = (_a = process.env.VAATI_REDIS_URL) !== null && _a !== void 0 ? _a : process.env.REDIS_URL) !== null && _b !== void 0 ? _b : 'redis://:redis@localhost:6379';
    }
    get defaultTenantId() {
        var _a;
        return (_a = process.env.VAATI_DEFAULT_TENANT_ID) !== null && _a !== void 0 ? _a : 'default';
    }
    get defaultTenantName() {
        var _a;
        return (_a = process.env.VAATI_DEFAULT_TENANT_NAME) !== null && _a !== void 0 ? _a : 'Default Enterprise Tenant';
    }
    get masterApiKey() {
        var _a, _b;
        return (_b = (_a = process.env.VAATI_API_KEY) !== null && _a !== void 0 ? _a : process.env.WAHA_API_KEY) !== null && _b !== void 0 ? _b : 'vaati_master_secret_key';
    }
    get rateLimitPerMinute() {
        var _a;
        const limit = parseInt((_a = process.env.VAATI_RATE_LIMIT_PER_MINUTE) !== null && _a !== void 0 ? _a : '6000', 10);
        return isNaN(limit) ? 6000 : limit;
    }
    get maxPayloadBytes() {
        var _a;
        const size = parseInt((_a = process.env.VAATI_MAX_PAYLOAD_BYTES) !== null && _a !== void 0 ? _a : '10485760', 10);
        return isNaN(size) ? 10485760 : size;
    }
    get apiKeyHeader() {
        var _a;
        return (_a = process.env.VAATI_API_KEY_HEADER) !== null && _a !== void 0 ? _a : 'x-vaati-api-key';
    }
};
exports.VaatiConfigService = VaatiConfigService;
exports.VaatiConfigService = VaatiConfigService = __decorate([
    (0, common_1.Injectable)()
], VaatiConfigService);
//# sourceMappingURL=vaati.config.js.map