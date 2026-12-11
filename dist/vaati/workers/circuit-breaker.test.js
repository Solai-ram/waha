"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const circuit_breaker_service_1 = require("./circuit-breaker.service");
describe('VaatiCircuitBreakerService', () => {
    let circuitBreaker;
    let mockLogger;
    beforeEach(() => {
        mockLogger = {
            info: jest.fn(),
            warn: jest.fn(),
            error: jest.fn(),
        };
        circuitBreaker = new circuit_breaker_service_1.VaatiCircuitBreakerService(mockLogger);
    });
    test('starts in CLOSED state and allows execution', () => {
        const target = 'https://api.external.hospital/webhook';
        expect(circuitBreaker.getState(target)).toBe(circuit_breaker_service_1.CircuitState.CLOSED);
        expect(circuitBreaker.canExecute(target)).toBe(true);
    });
    test('trips to OPEN state after reaching failure threshold', () => {
        const target = 'https://api.external.hospital/webhook';
        const opts = { failureThreshold: 3, resetTimeoutMs: 1000 };
        circuitBreaker.recordFailure(target, opts);
        circuitBreaker.recordFailure(target, opts);
        expect(circuitBreaker.canExecute(target, opts)).toBe(true);
        circuitBreaker.recordFailure(target, opts);
        expect(circuitBreaker.getState(target)).toBe(circuit_breaker_service_1.CircuitState.OPEN);
        expect(circuitBreaker.canExecute(target, opts)).toBe(false);
    });
    test('transitions to HALF_OPEN and resets to CLOSED upon success', async () => {
        const target = 'https://api.external.hospital/webhook';
        const opts = { failureThreshold: 2, resetTimeoutMs: 50 };
        circuitBreaker.recordFailure(target, opts);
        circuitBreaker.recordFailure(target, opts);
        expect(circuitBreaker.canExecute(target, opts)).toBe(false);
        await new Promise((resolve) => setTimeout(resolve, 60));
        expect(circuitBreaker.canExecute(target, opts)).toBe(true);
        expect(circuitBreaker.getState(target)).toBe(circuit_breaker_service_1.CircuitState.HALF_OPEN);
        circuitBreaker.recordSuccess(target);
        expect(circuitBreaker.getState(target)).toBe(circuit_breaker_service_1.CircuitState.CLOSED);
    });
});
//# sourceMappingURL=circuit-breaker.test.js.map