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
exports.VaatiCircuitBreakerService = exports.CircuitState = void 0;
const common_1 = require("@nestjs/common");
const nestjs_pino_1 = require("nestjs-pino");
var CircuitState;
(function (CircuitState) {
    CircuitState["CLOSED"] = "CLOSED";
    CircuitState["OPEN"] = "OPEN";
    CircuitState["HALF_OPEN"] = "HALF_OPEN";
})(CircuitState || (exports.CircuitState = CircuitState = {}));
let VaatiCircuitBreakerService = class VaatiCircuitBreakerService {
    constructor(logger) {
        this.logger = logger;
        this.circuits = new Map();
    }
    canExecute(targetKey, options) {
        var _a;
        const circuit = this.circuits.get(targetKey);
        if (!circuit) {
            return true;
        }
        const resetTimeout = (_a = options === null || options === void 0 ? void 0 : options.resetTimeoutMs) !== null && _a !== void 0 ? _a : 30000;
        const now = Date.now();
        if (circuit.state === CircuitState.OPEN) {
            if (now >= circuit.nextAttemptTime) {
                circuit.state = CircuitState.HALF_OPEN;
                this.logger.info({ target: targetKey }, 'Circuit transitioned to HALF_OPEN (probing)');
                return true;
            }
            return false;
        }
        return true;
    }
    recordSuccess(targetKey) {
        const circuit = this.circuits.get(targetKey);
        if (circuit) {
            if (circuit.state === CircuitState.HALF_OPEN || circuit.state === CircuitState.OPEN) {
                this.logger.info({ target: targetKey }, 'Circuit closed successfully following recovery');
            }
            this.circuits.delete(targetKey);
        }
    }
    recordFailure(targetKey, options) {
        var _a, _b;
        const failureThreshold = (_a = options === null || options === void 0 ? void 0 : options.failureThreshold) !== null && _a !== void 0 ? _a : 5;
        const resetTimeout = (_b = options === null || options === void 0 ? void 0 : options.resetTimeoutMs) !== null && _b !== void 0 ? _b : 30000;
        const now = Date.now();
        let circuit = this.circuits.get(targetKey);
        if (!circuit) {
            circuit = {
                state: CircuitState.CLOSED,
                failureCount: 1,
                lastFailureTime: now,
                nextAttemptTime: 0,
            };
            this.circuits.set(targetKey, circuit);
        }
        else {
            circuit.failureCount += 1;
            circuit.lastFailureTime = now;
        }
        if (circuit.failureCount >= failureThreshold) {
            circuit.state = CircuitState.OPEN;
            circuit.nextAttemptTime = now + resetTimeout;
            this.logger.warn({ target: targetKey, failureCount: circuit.failureCount, resetInMs: resetTimeout }, 'Circuit tripped to OPEN; downstream requests will be throttled/isolated');
        }
    }
    getState(targetKey) {
        const circuit = this.circuits.get(targetKey);
        if (!circuit) {
            return CircuitState.CLOSED;
        }
        if (circuit.state === CircuitState.OPEN && Date.now() >= circuit.nextAttemptTime) {
            return CircuitState.HALF_OPEN;
        }
        return circuit.state;
    }
};
exports.VaatiCircuitBreakerService = VaatiCircuitBreakerService;
exports.VaatiCircuitBreakerService = VaatiCircuitBreakerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, nestjs_pino_1.InjectPinoLogger)('VaatiCircuitBreakerService')),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger])
], VaatiCircuitBreakerService);
//# sourceMappingURL=circuit-breaker.service.js.map