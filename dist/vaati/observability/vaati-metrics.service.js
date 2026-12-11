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
exports.VaatiMetricsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prometheus-io/client");
const vaati_config_1 = require("../config/vaati.config");
let VaatiMetricsService = class VaatiMetricsService {
    constructor(config) {
        this.config = config;
        this.contentType = 'text/plain; version=0.0.4; charset=utf-8';
        this.registry = new client_1.Registry();
        this.registry.setDefaultLabels({ platform: 'vaati_2_0' });
        (0, client_1.collectDefaultMetrics)({ register: this.registry, prefix: 'vaati_' });
        this.messagesPublishedTotal = new client_1.Counter({
            name: 'vaati_messages_published_total',
            help: 'Total count of messages published through VAATI gateway',
            labelNames: ['tenant', 'exchange', 'status'],
            registers: [this.registry],
        });
        this.messagesRoutedTotal = new client_1.Counter({
            name: 'vaati_messages_routed_total',
            help: 'Total count of messages routed from exchanges to bound queues',
            labelNames: ['tenant', 'exchange', 'queue'],
            registers: [this.registry],
        });
        this.messagesConsumedTotal = new client_1.Counter({
            name: 'vaati_messages_consumed_total',
            help: 'Total count of messages processed by consumers (ack, retry, dead_letter)',
            labelNames: ['tenant', 'queue', 'status'],
            registers: [this.registry],
        });
        this.processingDurationSeconds = new client_1.Histogram({
            name: 'vaati_processing_duration_seconds',
            help: 'Histogram of consumer processing duration in seconds',
            labelNames: ['tenant', 'queue'],
            buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
            registers: [this.registry],
        });
        this.queueDepth = new client_1.Gauge({
            name: 'vaati_queue_depth',
            help: 'Real-time job count in queues by state (waiting, active, delayed, failed)',
            labelNames: ['tenant', 'queue', 'state'],
            registers: [this.registry],
        });
        this.deadLettersTotal = new client_1.Gauge({
            name: 'vaati_dead_letters_total',
            help: 'Count of dead letter records in Dead Letter Office',
            labelNames: ['tenant', 'queue'],
            registers: [this.registry],
        });
        this.activeWorkersTotal = new client_1.Gauge({
            name: 'vaati_active_workers_total',
            help: 'Count of active worker consumers registered for queues',
            labelNames: ['tenant', 'queue'],
            registers: [this.registry],
        });
    }
    recordPublished(tenant, exchange, status) {
        this.messagesPublishedTotal.inc({ tenant: tenant, exchange: exchange, status: status });
    }
    recordRouted(tenant, exchange, queue) {
        this.messagesRoutedTotal.inc({ tenant: tenant, exchange: exchange, queue: queue });
    }
    recordConsumed(tenant, queue, status) {
        this.messagesConsumedTotal.inc({ tenant: tenant, queue: queue, status: status });
    }
    observeDuration(tenant, queue, durationSeconds) {
        this.processingDurationSeconds.observe({ tenant: tenant, queue: queue }, durationSeconds);
    }
    setQueueDepth(tenant, queue, state, count) {
        this.queueDepth.set({ tenant: tenant, queue: queue, state: state }, count);
    }
    async render() {
        return await this.registry.metrics();
    }
};
exports.VaatiMetricsService = VaatiMetricsService;
exports.VaatiMetricsService = VaatiMetricsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService])
], VaatiMetricsService);
//# sourceMappingURL=vaati-metrics.service.js.map