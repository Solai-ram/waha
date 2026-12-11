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
exports.PrometheusConfigService = exports.PrometheusEnvSchema = void 0;
exports.isPrometheusEnabled = isPrometheusEnabled;
exports.getPrometheusPath = getPrometheusPath;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const helpers_1 = require("../../helpers");
const enums_dto_1 = require("../../structures/enums.dto");
const events_1 = require("../../utils/events");
const Joi = require("joi");
const nestjs_pino_1 = require("nestjs-pino");
var Env;
(function (Env) {
    Env["WAHA_PROMETHEUS_ENABLED"] = "WAHA_PROMETHEUS_ENABLED";
    Env["WAHA_PROMETHEUS_PATH"] = "WAHA_PROMETHEUS_PATH";
    Env["WAHA_PROMETHEUS_METRIC_PREFIX"] = "WAHA_PROMETHEUS_METRIC_PREFIX";
    Env["WAHA_PROMETHEUS_HTTP_DURATION_BUCKETS"] = "WAHA_PROMETHEUS_HTTP_DURATION_BUCKETS";
    Env["WAHA_PROMETHEUS_USERNAME"] = "WAHA_PROMETHEUS_USERNAME";
    Env["WAHA_PROMETHEUS_PASSWORD"] = "WAHA_PROMETHEUS_PASSWORD";
    Env["WAHA_PROMETHEUS_TRACK_EVENTS"] = "WAHA_PROMETHEUS_TRACK_EVENTS";
})(Env || (Env = {}));
const DEFAULT_PATH = '/metrics';
const DEFAULT_METRIC_PREFIX = 'waha_';
const DEFAULT_HTTP_DURATION_BUCKETS = [
    0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10, 30,
];
exports.PrometheusEnvSchema = Joi.object({
    [Env.WAHA_PROMETHEUS_ENABLED]: Joi.boolean().truthy('1').falsy('0'),
    [Env.WAHA_PROMETHEUS_PATH]: Joi.string().pattern(/^\//).allow(''),
    [Env.WAHA_PROMETHEUS_METRIC_PREFIX]: Joi.string().allow(''),
    [Env.WAHA_PROMETHEUS_HTTP_DURATION_BUCKETS]: Joi.string()
        .pattern(/^\d+(\.\d+)?(,\d+(\.\d+)?)*$/)
        .allow(''),
    [Env.WAHA_PROMETHEUS_USERNAME]: Joi.string().allow(''),
    [Env.WAHA_PROMETHEUS_PASSWORD]: Joi.string().allow(''),
    [Env.WAHA_PROMETHEUS_TRACK_EVENTS]: Joi.string().allow(''),
});
function isPrometheusEnabled(env) {
    const value = env[Env.WAHA_PROMETHEUS_ENABLED];
    if (!value) {
        return false;
    }
    return (0, helpers_1.parseBool)(value);
}
function getPrometheusPath() {
    return process.env[Env.WAHA_PROMETHEUS_PATH] || DEFAULT_PATH;
}
let PrometheusConfigService = class PrometheusConfigService {
    constructor(configService, logger) {
        this.configService = configService;
        this.logger = logger;
        this.eventUnmask = new events_1.EventWildUnmask(enums_dto_1.WAHAEvents, enums_dto_1.WAHAEventsWild);
    }
    get path() {
        return getPrometheusPath();
    }
    get metricPrefix() {
        return this.configService.get(Env.WAHA_PROMETHEUS_METRIC_PREFIX, DEFAULT_METRIC_PREFIX);
    }
    get httpDurationBuckets() {
        const value = this.configService.get(Env.WAHA_PROMETHEUS_HTTP_DURATION_BUCKETS, '');
        if (!value) {
            return DEFAULT_HTTP_DURATION_BUCKETS;
        }
        return value.split(',').map((bucket) => parseFloat(bucket));
    }
    get events() {
        const value = this.configService.get(Env.WAHA_PROMETHEUS_TRACK_EVENTS, '');
        if (!value) {
            return [enums_dto_1.WAHAEvents.MESSAGE_ANY];
        }
        const names = value
            .split(',')
            .map((entry) => entry.trim())
            .filter(Boolean);
        const result = this.eventUnmask.unmask(names);
        if (result.unknown.length > 0) {
            throw new Error(`${Env.WAHA_PROMETHEUS_TRACK_EVENTS} - unknown events '${result.unknown.join(', ')}', ` +
                `expected '*' or: ${Object.values(enums_dto_1.WAHAEvents).join(', ')}`);
        }
        return result.events;
    }
    get credentials() {
        const username = this.configService.get(Env.WAHA_PROMETHEUS_USERNAME, '');
        const password = this.configService.get(Env.WAHA_PROMETHEUS_PASSWORD, '');
        if (!username && !password) {
            return null;
        }
        if (!username || !password) {
            this.logger.warn('Set up both WAHA_PROMETHEUS_USERNAME and WAHA_PROMETHEUS_PASSWORD ' +
                'to enable metrics endpoint authentication.');
            return null;
        }
        return [username, password];
    }
};
exports.PrometheusConfigService = PrometheusConfigService;
exports.PrometheusConfigService = PrometheusConfigService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_pino_1.InjectPinoLogger)(PrometheusConfigService.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        nestjs_pino_1.PinoLogger])
], PrometheusConfigService);
//# sourceMappingURL=prometheus.config.js.map