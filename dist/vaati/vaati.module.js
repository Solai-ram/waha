"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiModule = void 0;
const common_1 = require("@nestjs/common");
const session_plugins_module_1 = require("../plugins/session.plugins.module");
const vaati_api_key_guard_1 = require("./auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("./auth/vaati-rbac.guard");
const vaati_publisher_service_1 = require("./broker/publisher/vaati-publisher.service");
const vaati_queue_service_1 = require("./broker/queues/vaati-queue.service");
const exchange_router_1 = require("./broker/routing/exchange-router");
const vaati_config_1 = require("./config/vaati.config");
const vaati_apikeys_controller_1 = require("./controllers/vaati.apikeys.controller");
const vaati_audit_controller_1 = require("./controllers/vaati.audit.controller");
const vaati_consumers_controller_1 = require("./controllers/vaati.consumers.controller");
const vaati_dead_letter_controller_1 = require("./controllers/vaati.dead-letter.controller");
const vaati_exchanges_controller_1 = require("./controllers/vaati.exchanges.controller");
const vaati_health_controller_1 = require("./controllers/vaati.health.controller");
const vaati_messages_controller_1 = require("./controllers/vaati.messages.controller");
const vaati_metrics_controller_1 = require("./controllers/vaati.metrics.controller");
const vaati_queues_controller_1 = require("./controllers/vaati.queues.controller");
const vaati_tenants_controller_1 = require("./controllers/vaati.tenants.controller");
const vaati_waha_controller_1 = require("./controllers/vaati.waha.controller");
const vaati_workers_controller_1 = require("./controllers/vaati.workers.controller");
const vaati_database_1 = require("./database/vaati.database");
const vaati_metrics_service_1 = require("./observability/vaati-metrics.service");
const vaati_rate_limit_service_1 = require("./rate-limit/vaati-rate-limit.service");
const vaati_dead_letter_service_1 = require("./reliability/dlq/vaati-dead-letter.service");
const vaati_idempotency_service_1 = require("./reliability/idempotency/vaati-idempotency.service");
const vaati_outbox_worker_service_1 = require("./reliability/outbox/vaati-outbox-worker.service");
const api_key_repository_1 = require("./repositories/api-key.repository");
const audit_log_repository_1 = require("./repositories/audit-log.repository");
const binding_repository_1 = require("./repositories/binding.repository");
const dead_letter_repository_1 = require("./repositories/dead-letter.repository");
const exchange_repository_1 = require("./repositories/exchange.repository");
const message_repository_1 = require("./repositories/message.repository");
const queue_repository_1 = require("./repositories/queue.repository");
const tenant_repository_1 = require("./repositories/tenant.repository");
const vaati_waha_bridge_service_1 = require("./waha-bridge/vaati-waha-bridge.service");
const circuit_breaker_service_1 = require("./workers/circuit-breaker.service");
const vaati_worker_coordinator_service_1 = require("./workers/vaati-worker-coordinator.service");
let VaatiModule = class VaatiModule {
};
exports.VaatiModule = VaatiModule;
exports.VaatiModule = VaatiModule = __decorate([
    (0, common_1.Module)({
        imports: [session_plugins_module_1.SessionPluginsModule],
        controllers: [
            vaati_health_controller_1.VaatiHealthController,
            vaati_tenants_controller_1.VaatiTenantsController,
            vaati_apikeys_controller_1.VaatiApiKeysController,
            vaati_exchanges_controller_1.VaatiExchangesController,
            vaati_queues_controller_1.VaatiQueuesController,
            vaati_messages_controller_1.VaatiMessagesController,
            vaati_workers_controller_1.VaatiWorkersController,
            vaati_consumers_controller_1.VaatiConsumersController,
            vaati_dead_letter_controller_1.VaatiDeadLetterController,
            vaati_waha_controller_1.VaatiWahaController,
            vaati_metrics_controller_1.VaatiMetricsController,
            vaati_audit_controller_1.VaatiAuditController,
        ],
        providers: [
            vaati_config_1.VaatiConfigService,
            vaati_database_1.VaatiDatabaseService,
            tenant_repository_1.TenantRepository,
            api_key_repository_1.ApiKeyRepository,
            exchange_repository_1.ExchangeRepository,
            queue_repository_1.QueueRepository,
            binding_repository_1.BindingRepository,
            message_repository_1.MessageRepository,
            dead_letter_repository_1.DeadLetterRepository,
            audit_log_repository_1.AuditLogRepository,
            vaati_rate_limit_service_1.VaatiRateLimitService,
            vaati_api_key_guard_1.VaatiApiKeyGuard,
            vaati_rbac_guard_1.VaatiRbacGuard,
            exchange_router_1.ExchangeRouterService,
            vaati_queue_service_1.VaatiQueueService,
            vaati_publisher_service_1.VaatiPublisherService,
            circuit_breaker_service_1.VaatiCircuitBreakerService,
            vaati_worker_coordinator_service_1.VaatiWorkerCoordinator,
            vaati_outbox_worker_service_1.VaatiOutboxWorkerService,
            vaati_idempotency_service_1.VaatiIdempotencyService,
            vaati_dead_letter_service_1.VaatiDeadLetterService,
            vaati_waha_bridge_service_1.VaatiWahaBridgeService,
            vaati_metrics_service_1.VaatiMetricsService,
        ],
        exports: [
            vaati_config_1.VaatiConfigService,
            vaati_database_1.VaatiDatabaseService,
            tenant_repository_1.TenantRepository,
            api_key_repository_1.ApiKeyRepository,
            exchange_repository_1.ExchangeRepository,
            queue_repository_1.QueueRepository,
            binding_repository_1.BindingRepository,
            message_repository_1.MessageRepository,
            dead_letter_repository_1.DeadLetterRepository,
            audit_log_repository_1.AuditLogRepository,
            vaati_rate_limit_service_1.VaatiRateLimitService,
            vaati_api_key_guard_1.VaatiApiKeyGuard,
            vaati_rbac_guard_1.VaatiRbacGuard,
            exchange_router_1.ExchangeRouterService,
            vaati_queue_service_1.VaatiQueueService,
            vaati_publisher_service_1.VaatiPublisherService,
            circuit_breaker_service_1.VaatiCircuitBreakerService,
            vaati_worker_coordinator_service_1.VaatiWorkerCoordinator,
            vaati_outbox_worker_service_1.VaatiOutboxWorkerService,
            vaati_idempotency_service_1.VaatiIdempotencyService,
            vaati_dead_letter_service_1.VaatiDeadLetterService,
            vaati_waha_bridge_service_1.VaatiWahaBridgeService,
            vaati_metrics_service_1.VaatiMetricsService,
        ],
    })
], VaatiModule);
//# sourceMappingURL=vaati.module.js.map