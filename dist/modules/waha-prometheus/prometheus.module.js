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
exports.PrometheusModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const basicAuth_1 = require("../../core/auth/basicAuth");
const prometheus_config_1 = require("./prometheus.config");
const prometheus_controller_1 = require("./prometheus.controller");
const prometheus_events_subscriber_1 = require("./prometheus.events.subscriber");
const prometheus_http_middleware_1 = require("./prometheus.http.middleware");
const prometheus_metrics_1 = require("./prometheus.metrics");
const prometheus_sessions_collector_1 = require("./prometheus.sessions.collector");
const http_paths_module_1 = require("../../plugins/http.paths.module");
const HttpPathsService_1 = require("../../plugins/HttpPathsService");
let PrometheusModule = class PrometheusModule {
    constructor(config, httpPaths) {
        this.config = config;
        httpPaths.register({
            prefix: this.config.path,
            include: { accessLog: false, authBasic: false, metrics: false },
        });
    }
    configure(consumer) {
        const credentials = this.config.credentials;
        if (credentials) {
            const username = credentials[0];
            const password = credentials[1];
            consumer
                .apply((0, basicAuth_1.BasicAuthFunction)(username, password))
                .forRoutes(this.config.path);
        }
        consumer.apply(prometheus_http_middleware_1.HttpMetricsMiddleware).forRoutes('api', 'mcp');
    }
};
exports.PrometheusModule = PrometheusModule;
exports.PrometheusModule = PrometheusModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                validationSchema: prometheus_config_1.PrometheusEnvSchema,
            }),
            http_paths_module_1.HttpPathsModule,
        ],
        providers: [
            prometheus_config_1.PrometheusConfigService,
            prometheus_metrics_1.WahaMetrics,
            prometheus_http_middleware_1.HttpMetricsMiddleware,
            prometheus_sessions_collector_1.SessionMetricsCollector,
            prometheus_events_subscriber_1.EventMetricsSubscriber,
        ],
        controllers: [prometheus_controller_1.PrometheusController],
    }),
    __metadata("design:paramtypes", [prometheus_config_1.PrometheusConfigService,
        HttpPathsService_1.HttpPathsService])
], PrometheusModule);
//# sourceMappingURL=prometheus.module.js.map