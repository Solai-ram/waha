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
exports.DashboardConfigService = exports.DashboardEnvSchema = void 0;
exports.isDashboardEnabled = isDashboardEnabled;
exports.getDashboardUri = getDashboardUri;
const common_1 = require("@nestjs/common");
const config_1 = require("../../core/auth/config");
const helpers_1 = require("../../helpers");
const Joi = require("joi");
const nestjs_pino_1 = require("nestjs-pino");
var Env;
(function (Env) {
    Env["WAHA_DASHBOARD_ENABLED"] = "WAHA_DASHBOARD_ENABLED";
    Env["WAHA_DASHBOARD_USERNAME"] = "WAHA_DASHBOARD_USERNAME";
    Env["WAHA_DASHBOARD_PASSWORD"] = "WAHA_DASHBOARD_PASSWORD";
})(Env || (Env = {}));
const DASHBOARD_URI = '/dashboard';
exports.DashboardEnvSchema = Joi.object({
    [Env.WAHA_DASHBOARD_ENABLED]: Joi.boolean()
        .truthy('1', 'yes')
        .falsy('0', 'no'),
    [Env.WAHA_DASHBOARD_USERNAME]: Joi.string().allow(''),
    [Env.WAHA_DASHBOARD_PASSWORD]: Joi.string().allow(''),
});
function isDashboardEnabled(env) {
    const value = env[Env.WAHA_DASHBOARD_ENABLED];
    if (!value) {
        return true;
    }
    return (0, helpers_1.parseBool)(value);
}
function getDashboardUri() {
    return DASHBOARD_URI;
}
let DashboardConfigService = class DashboardConfigService {
    constructor(logger) {
        this.logger = logger;
        this.dashboardUri = getDashboardUri();
    }
    get credentials() {
        const user = config_1.Auth.dashboard.username.value || '';
        const password = config_1.Auth.dashboard.password.value || '';
        if (!user && !password) {
            return null;
        }
        if ((user && !password) || (!user && password)) {
            this.logger.warn('Set up both WAHA_DASHBOARD_USERNAME and WAHA_DASHBOARD_PASSWORD ' +
                'to enable dashboard authentication.');
            return null;
        }
        return [user, password];
    }
};
exports.DashboardConfigService = DashboardConfigService;
exports.DashboardConfigService = DashboardConfigService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_pino_1.InjectPinoLogger)('DashboardConfigService')),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger])
], DashboardConfigService);
//# sourceMappingURL=dashboard.config.js.map