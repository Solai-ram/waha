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
exports.ExchangeRouterService = void 0;
const common_1 = require("@nestjs/common");
const topic_matcher_1 = require("./topic-matcher");
const binding_repository_1 = require("../../repositories/binding.repository");
const exchange_repository_1 = require("../../repositories/exchange.repository");
const vaati_types_1 = require("../../types/vaati.types");
let ExchangeRouterService = class ExchangeRouterService {
    constructor(exchangeRepo, bindingRepo) {
        this.exchangeRepo = exchangeRepo;
        this.bindingRepo = bindingRepo;
    }
    async routeMessage(tenantId, exchangeName, routingKey, headers = {}) {
        const exchange = await this.exchangeRepo.findByName(tenantId, exchangeName);
        if (!exchange) {
            throw new common_1.NotFoundException(`Exchange ${exchangeName} does not exist for tenant ${tenantId}`);
        }
        const bindings = await this.bindingRepo.findByExchange(tenantId, exchangeName);
        if (!bindings || bindings.length === 0) {
            return [];
        }
        const matchedQueues = new Set();
        for (const binding of bindings) {
            if (this.isBindingMatched(exchange.type, binding, routingKey, headers)) {
                matchedQueues.add(binding.queueName);
            }
        }
        return Array.from(matchedQueues);
    }
    isBindingMatched(exchangeType, binding, routingKey, headers) {
        switch (exchangeType) {
            case vaati_types_1.VaatiExchangeType.DIRECT:
                return binding.bindingKey === routingKey;
            case vaati_types_1.VaatiExchangeType.TOPIC:
                return (0, topic_matcher_1.matchTopic)(binding.bindingKey, routingKey);
            case vaati_types_1.VaatiExchangeType.FANOUT:
                return true;
            case vaati_types_1.VaatiExchangeType.HEADERS:
                return this.matchHeaders(binding.headerRules, headers);
            default:
                return false;
        }
    }
    matchHeaders(rules, messageHeaders) {
        if (!rules || Object.keys(rules).length === 0) {
            return true;
        }
        const matchType = rules['x-match'] === 'any' ? 'any' : 'all';
        const ruleKeys = Object.keys(rules).filter((k) => k !== 'x-match');
        if (ruleKeys.length === 0) {
            return true;
        }
        if (matchType === 'all') {
            for (const key of ruleKeys) {
                const expectedVal = rules[key];
                const actualVal = messageHeaders[key];
                if (expectedVal === '*' || expectedVal === '') {
                    if (actualVal === undefined)
                        return false;
                }
                else if (String(actualVal) !== String(expectedVal)) {
                    return false;
                }
            }
            return true;
        }
        else {
            for (const key of ruleKeys) {
                const expectedVal = rules[key];
                const actualVal = messageHeaders[key];
                if (expectedVal === '*' || expectedVal === '') {
                    if (actualVal !== undefined)
                        return true;
                }
                else if (String(actualVal) === String(expectedVal)) {
                    return true;
                }
            }
            return false;
        }
    }
};
exports.ExchangeRouterService = ExchangeRouterService;
exports.ExchangeRouterService = ExchangeRouterService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [exchange_repository_1.ExchangeRepository,
        binding_repository_1.BindingRepository])
], ExchangeRouterService);
//# sourceMappingURL=exchange-router.js.map