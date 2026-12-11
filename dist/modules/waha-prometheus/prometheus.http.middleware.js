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
exports.HttpMetricsMiddleware = void 0;
const common_1 = require("@nestjs/common");
const prometheus_metrics_1 = require("./prometheus.metrics");
const HttpPathsService_1 = require("../../plugins/HttpPathsService");
let HttpMetricsMiddleware = class HttpMetricsMiddleware {
    constructor(metrics, httpPaths) {
        this.metrics = metrics;
        this.httpPaths = httpPaths;
    }
    use(req, res, next) {
        const pathname = (req.originalUrl || req.url || '').split('?')[0];
        if (this.httpPaths.isHttpMetricsIgnored(pathname)) {
            next();
            return;
        }
        const start = process.hrtime.bigint();
        res.on('finish', () => {
            const durationSeconds = Number(process.hrtime.bigint() - start) / 1e9;
            this.metrics.observeHttpRequest(req.method, res.statusCode, durationSeconds);
        });
        next();
    }
};
exports.HttpMetricsMiddleware = HttpMetricsMiddleware;
exports.HttpMetricsMiddleware = HttpMetricsMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prometheus_metrics_1.WahaMetrics,
        HttpPathsService_1.HttpPathsService])
], HttpMetricsMiddleware);
//# sourceMappingURL=prometheus.http.middleware.js.map