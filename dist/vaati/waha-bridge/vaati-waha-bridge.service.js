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
exports.VaatiWahaBridgeService = void 0;
const common_1 = require("@nestjs/common");
const manager_abc_1 = require("../../core/abc/manager.abc");
const SessionPluginsService_1 = require("../../plugins/SessionPluginsService");
const vaati_publisher_service_1 = require("../broker/publisher/vaati-publisher.service");
const vaati_config_1 = require("../config/vaati.config");
const binding_repository_1 = require("../repositories/binding.repository");
const exchange_repository_1 = require("../repositories/exchange.repository");
const queue_repository_1 = require("../repositories/queue.repository");
const vaati_types_1 = require("../types/vaati.types");
const vaati_waha_bridge_plugin_1 = require("./vaati-waha-bridge.plugin");
const vaati_worker_coordinator_service_1 = require("../workers/vaati-worker-coordinator.service");
const nestjs_pino_1 = require("nestjs-pino");
let VaatiWahaBridgeService = class VaatiWahaBridgeService {
    constructor(config, exchangeRepo, queueRepo, bindingRepo, publisherService, workerCoordinator, pluginsService, sessionManager, logger) {
        this.config = config;
        this.exchangeRepo = exchangeRepo;
        this.queueRepo = queueRepo;
        this.bindingRepo = bindingRepo;
        this.publisherService = publisherService;
        this.workerCoordinator = workerCoordinator;
        this.pluginsService = pluginsService;
        this.sessionManager = sessionManager;
        this.logger = logger;
        this.inboundEventsCount = 0;
        this.outboundCommandsCount = 0;
        this.tenantId = this.config.defaultTenantId;
    }
    async onApplicationBootstrap() {
        var _a, _b;
        if (!this.config.isEnabled) {
            return;
        }
        try {
            await this.initBrokerTopology();
            this.registerOutboundWorker();
            if (this.pluginsService) {
                this.pluginsService.register(this);
                (_a = this.logger) === null || _a === void 0 ? void 0 : _a.info('Registered VAATI WhatsApp Bridge plugin provider with SessionPluginsService');
            }
        }
        catch (err) {
            (_b = this.logger) === null || _b === void 0 ? void 0 : _b.error({ err: err.message }, 'Failed to initialize VAATI WhatsApp Bridge');
        }
    }
    plugins(session) {
        return [
            {
                plugin: vaati_waha_bridge_plugin_1.VaatiWahaBridgePlugin,
                config: null,
                deps: {
                    bridgeService: this,
                },
            },
        ];
    }
    async initBrokerTopology() {
        var _a;
        await this.exchangeRepo.declare({
            id: 'ex_waha_events',
            tenantId: this.tenantId,
            name: 'waha.events',
            type: vaati_types_1.VaatiExchangeType.TOPIC,
            durable: true,
        });
        await this.exchangeRepo.declare({
            id: 'ex_waha_commands',
            tenantId: this.tenantId,
            name: 'waha.commands',
            type: vaati_types_1.VaatiExchangeType.TOPIC,
            durable: true,
        });
        await this.queueRepo.declare({
            id: 'q_waha_outbound',
            tenantId: this.tenantId,
            name: 'waha.outbound',
            durable: true,
            priority: true,
            maxAttempts: 5,
        });
        await this.bindingRepo.bind({
            id: 'bind_waha_outbound',
            tenantId: this.tenantId,
            exchangeName: 'waha.commands',
            queueName: 'waha.outbound',
            bindingKey: 'waha.send.#',
        });
        (_a = this.logger) === null || _a === void 0 ? void 0 : _a.info('VAATI WhatsApp broker topology declared (waha.events, waha.commands, waha.outbound)');
    }
    registerOutboundWorker() {
        this.workerCoordinator.registerInternalHandler('wahaOutboundHandler', async (msg) => {
            return await this.handleOutboundMessage(msg.payload);
        });
        this.workerCoordinator.subscribe(this.tenantId, 'waha.outbound', {
            internalHandlerName: 'wahaOutboundHandler',
            concurrency: 20,
        }).catch((err) => {
            var _a;
            (_a = this.logger) === null || _a === void 0 ? void 0 : _a.warn({ err: err.message }, 'Could not automatically subscribe waha.outbound to coordinator');
        });
    }
    async handleOutboundMessage(payload) {
        var _a, _b, _c;
        const sessionName = (_a = payload.session) !== null && _a !== void 0 ? _a : 'default';
        const chatId = payload.chatId;
        if (!chatId) {
            throw new Error('Missing chatId in outbound WhatsApp command payload');
        }
        if (!this.sessionManager) {
            throw new Error('SessionManager is not available in current runtime');
        }
        const isRunning = this.sessionManager.isRunning(sessionName);
        if (!isRunning) {
            throw new Error(`WhatsApp session '${sessionName}' is not running; requeuing command`);
        }
        const session = this.sessionManager.getSession(sessionName);
        if (payload.poll) {
            const pollRes = await session.sendPoll({
                chatId: chatId,
                poll: payload.poll,
            });
            this.outboundCommandsCount++;
            return pollRes;
        }
        if (payload.file) {
            const fileRes = await session.sendFile({
                chatId: chatId,
                file: payload.file,
            });
            this.outboundCommandsCount++;
            return fileRes;
        }
        if (payload.seen) {
            const seenRes = await session.sendSeen({ chatId: chatId });
            this.outboundCommandsCount++;
            return seenRes;
        }
        const textRes = await session.sendText({
            chatId: chatId,
            text: (_b = payload.text) !== null && _b !== void 0 ? _b : '',
            linkPreview: (_c = payload.linkPreview) !== null && _c !== void 0 ? _c : true,
        });
        this.outboundCommandsCount++;
        return textRes;
    }
    async publishInboundEvent(session, event, payload) {
        const routingKey = `waha.event.${session}.${event}`;
        const pubAuth = {
            tenantId: this.tenantId,
            actorId: 'waha_bridge_system',
            actorRole: vaati_types_1.VaatiRole.ADMIN,
            apiKeyId: null,
            allowedExchanges: ['*'],
            allowedQueues: ['*'],
        };
        const result = await this.publisherService.publish({
            exchange: 'waha.events',
            routingKey: routingKey,
            tenantId: this.tenantId,
            headers: {
                'x-waha-session': session,
                'x-waha-event': event,
            },
            payload: payload,
        }, pubAuth);
        this.inboundEventsCount++;
        return result;
    }
    async dispatchOutboundCommand(dto, auth) {
        var _a, _b;
        const session = (_a = dto.session) !== null && _a !== void 0 ? _a : 'default';
        const messageType = dto.poll ? 'poll' : dto.file ? 'file' : dto.seen ? 'seen' : 'text';
        const routingKey = `waha.send.${session}.${messageType}`;
        return await this.publisherService.publish({
            exchange: 'waha.commands',
            routingKey: routingKey,
            tenantId: auth.tenantId,
            headers: {
                'x-waha-target-session': session,
                'x-waha-message-type': messageType,
            },
            payload: {
                session: session,
                chatId: dto.chatId,
                text: dto.text,
                linkPreview: (_b = dto.linkPreview) !== null && _b !== void 0 ? _b : true,
                poll: dto.poll,
                file: dto.file,
                seen: dto.seen,
            },
        }, auth);
    }
    getMetrics() {
        return {
            inboundEventsForwarded: this.inboundEventsCount,
            outboundCommandsProcessed: this.outboundCommandsCount,
            topology: {
                eventsExchange: 'waha.events',
                commandsExchange: 'waha.commands',
                outboundQueue: 'waha.outbound',
            },
        };
    }
};
exports.VaatiWahaBridgeService = VaatiWahaBridgeService;
exports.VaatiWahaBridgeService = VaatiWahaBridgeService = __decorate([
    (0, common_1.Injectable)(),
    __param(6, (0, common_1.Optional)()),
    __param(7, (0, common_1.Optional)()),
    __param(7, (0, common_1.Inject)((0, common_1.forwardRef)(() => manager_abc_1.SessionManager))),
    __param(8, (0, nestjs_pino_1.InjectPinoLogger)('VaatiWahaBridgeService')),
    __metadata("design:paramtypes", [vaati_config_1.VaatiConfigService,
        exchange_repository_1.ExchangeRepository,
        queue_repository_1.QueueRepository,
        binding_repository_1.BindingRepository,
        vaati_publisher_service_1.VaatiPublisherService,
        vaati_worker_coordinator_service_1.VaatiWorkerCoordinator,
        SessionPluginsService_1.SessionPluginsService,
        manager_abc_1.SessionManager,
        nestjs_pino_1.PinoLogger])
], VaatiWahaBridgeService);
//# sourceMappingURL=vaati-waha-bridge.service.js.map