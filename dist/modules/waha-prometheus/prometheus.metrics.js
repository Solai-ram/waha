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
exports.WahaMetrics = void 0;
const common_1 = require("@nestjs/common");
const prometheus_config_1 = require("./prometheus.config");
const version_1 = require("../../version");
const client_1 = require("@prometheus-io/client");
let WahaMetrics = class WahaMetrics {
    constructor(config) {
        this.registry = new client_1.Registry();
        this.registry.setDefaultLabels({ worker: version_1.VERSION.worker.id || '' });
        const prefix = config.metricPrefix;
        (0, client_1.collectDefaultMetrics)({ register: this.registry, prefix: prefix });
        const up = new client_1.Gauge({
            name: `${prefix}up`,
            help: '1 if the WAHA process is serving Prometheus metrics',
            registers: [this.registry],
        });
        up.set(1);
        const info = new client_1.Gauge({
            name: `${prefix}info`,
            help: 'WAHA build information',
            labelNames: ['version', 'tier', 'engine', 'platform'],
            registers: [this.registry],
        });
        info.set({
            version: version_1.VERSION.version,
            tier: version_1.VERSION.tier,
            engine: version_1.VERSION.engine,
            platform: version_1.VERSION.platform,
        }, 1);
        this.httpRequests = new client_1.Counter({
            name: `${prefix}http_requests_total`,
            help: 'API HTTP requests handled by WAHA',
            labelNames: ['method', 'status'],
            registers: [this.registry],
        });
        this.httpDuration = new client_1.Histogram({
            name: `${prefix}http_request_duration_seconds`,
            help: 'API HTTP request duration in seconds',
            labelNames: ['method', 'status'],
            buckets: config.httpDurationBuckets,
            registers: [this.registry],
        });
        this.sessions = new client_1.Gauge({
            name: `${prefix}sessions`,
            help: 'WhatsApp sessions by status and engine',
            labelNames: ['status', 'engine'],
            registers: [this.registry],
        });
        this.sessionStatus = new client_1.Gauge({
            name: `${prefix}session_status`,
            help: 'Current status per session (1 = session is in this status)',
            labelNames: ['session', 'status', 'engine'],
            registers: [this.registry],
        });
        this.sessionActivity = new client_1.Gauge({
            name: `${prefix}session_activity_timestamp_seconds`,
            help: 'Unix timestamp of the last session activity',
            labelNames: ['session'],
            registers: [this.registry],
        });
        this.sessionStatusChange = new client_1.Gauge({
            name: `${prefix}session_status_change_timestamp_seconds`,
            help: 'Unix timestamp of the last session status change',
            labelNames: ['session'],
            registers: [this.registry],
        });
        this.messages = new client_1.Counter({
            name: `${prefix}messages_total`,
            help: 'WhatsApp messages observed by WAHA',
            labelNames: ['session', 'fromMe'],
            registers: [this.registry],
        });
        this.events = new client_1.Counter({
            name: `${prefix}events_total`,
            help: 'WAHA events observed by WAHA (WAHA_PROMETHEUS_TRACK_EVENTS)',
            labelNames: ['session', 'event'],
            registers: [this.registry],
        });
    }
    get contentType() {
        return this.registry.contentType;
    }
    observeHttpRequest(method, statusCode, durationSeconds) {
        const labels = {
            method: method.toUpperCase(),
            status: String(statusCode),
        };
        this.httpRequests.inc(labels);
        this.httpDuration.observe(labels, durationSeconds);
    }
    incrementMessage(session, fromMe) {
        this.messages.inc({ session: session, fromMe: String(fromMe) });
    }
    incrementEvent(session, event) {
        this.events.inc({ session: session, event: event });
    }
    observeSessionStatusChange(session, timestampMs) {
        this.sessionStatusChange.set({ session: session }, timestampMs / 1000);
    }
    setSessionCounts(rows) {
        this.sessions.reset();
        this.sessionStatus.reset();
        this.sessionActivity.reset();
        for (const row of rows) {
            this.sessions.inc({ status: row.status, engine: row.engine });
            this.sessionStatus.set({ session: row.name, status: row.status, engine: row.engine }, 1);
            if (row.activityTimestampMs) {
                this.sessionActivity.set({ session: row.name }, row.activityTimestampMs / 1000);
            }
        }
    }
    render() {
        return this.registry.metrics();
    }
};
exports.WahaMetrics = WahaMetrics;
exports.WahaMetrics = WahaMetrics = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prometheus_config_1.PrometheusConfigService])
], WahaMetrics);
//# sourceMappingURL=prometheus.metrics.js.map