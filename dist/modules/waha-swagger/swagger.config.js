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
exports.SwaggerConfigService = exports.SwaggerEnvSchema = void 0;
exports.isSwaggerEnabled = isSwaggerEnabled;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const config_2 = require("../../core/auth/config");
const helpers_1 = require("../../helpers");
const Joi = require("joi");
const nestjs_pino_1 = require("nestjs-pino");
var Env;
(function (Env) {
    Env["WHATSAPP_SWAGGER_ENABLED"] = "WHATSAPP_SWAGGER_ENABLED";
    Env["WHATSAPP_SWAGGER_CONFIG_ADVANCED"] = "WHATSAPP_SWAGGER_CONFIG_ADVANCED";
    Env["WHATSAPP_SWAGGER_USERNAME"] = "WHATSAPP_SWAGGER_USERNAME";
    Env["WHATSAPP_SWAGGER_PASSWORD"] = "WHATSAPP_SWAGGER_PASSWORD";
    Env["WHATSAPP_SWAGGER_NO_PASSWORD"] = "WHATSAPP_SWAGGER_NO_PASSWORD";
    Env["WHATSAPP_SWAGGER_TITLE"] = "WHATSAPP_SWAGGER_TITLE";
    Env["WHATSAPP_SWAGGER_DESCRIPTION"] = "WHATSAPP_SWAGGER_DESCRIPTION";
    Env["WHATSAPP_SWAGGER_EXTERNAL_DOC_URL"] = "WHATSAPP_SWAGGER_EXTERNAL_DOC_URL";
})(Env || (Env = {}));
exports.SwaggerEnvSchema = Joi.object({
    [Env.WHATSAPP_SWAGGER_ENABLED]: Joi.boolean()
        .truthy('1', 'yes')
        .falsy('0', 'no'),
    [Env.WHATSAPP_SWAGGER_CONFIG_ADVANCED]: Joi.boolean()
        .truthy('1', 'yes')
        .falsy('0', 'no'),
    [Env.WHATSAPP_SWAGGER_USERNAME]: Joi.string().allow(''),
    [Env.WHATSAPP_SWAGGER_PASSWORD]: Joi.string().allow(''),
    [Env.WHATSAPP_SWAGGER_NO_PASSWORD]: Joi.boolean()
        .truthy('1', 'yes')
        .falsy('0', 'no'),
    [Env.WHATSAPP_SWAGGER_TITLE]: Joi.string().allow(''),
    [Env.WHATSAPP_SWAGGER_DESCRIPTION]: Joi.string().allow(''),
    [Env.WHATSAPP_SWAGGER_EXTERNAL_DOC_URL]: Joi.string().allow(''),
});
function isSwaggerEnabled(env) {
    const value = env[Env.WHATSAPP_SWAGGER_ENABLED];
    if (!value) {
        return true;
    }
    return (0, helpers_1.parseBool)(value);
}
let SwaggerConfigService = class SwaggerConfigService {
    constructor(configService, logger) {
        this.configService = configService;
        this.logger = logger;
    }
    get advancedConfigEnabled() {
        const value = this.configService.get(Env.WHATSAPP_SWAGGER_CONFIG_ADVANCED, false);
        return (0, helpers_1.parseBool)(value);
    }
    get credentials() {
        const user = config_2.Auth.swagger.username.value;
        const password = config_2.Auth.swagger.password.value;
        if (!user && !password) {
            return null;
        }
        if ((user && !password) || (!user && password)) {
            this.logger.warn('Set up both WHATSAPP_SWAGGER_USERNAME and WHATSAPP_SWAGGER_PASSWORD ' +
                'to enable swagger authentication.');
            return null;
        }
        return [user, password];
    }
    get title() {
        return this.configService.get(Env.WHATSAPP_SWAGGER_TITLE, '');
    }
    get description() {
        return this.configService.get(Env.WHATSAPP_SWAGGER_DESCRIPTION, '');
    }
    get externalDocUrl() {
        return this.configService.get(Env.WHATSAPP_SWAGGER_EXTERNAL_DOC_URL, '');
    }
};
exports.SwaggerConfigService = SwaggerConfigService;
exports.SwaggerConfigService = SwaggerConfigService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, nestjs_pino_1.InjectPinoLogger)('SwaggerConfigService')),
    __metadata("design:paramtypes", [config_1.ConfigService,
        nestjs_pino_1.PinoLogger])
], SwaggerConfigService);
//# sourceMappingURL=swagger.config.js.map