import { PinoLogger } from 'nestjs-pino';
export declare enum CircuitState {
    CLOSED = "CLOSED",
    OPEN = "OPEN",
    HALF_OPEN = "HALF_OPEN"
}
export interface CircuitOptions {
    failureThreshold?: number;
    resetTimeoutMs?: number;
}
export declare class VaatiCircuitBreakerService {
    private readonly logger;
    private circuits;
    constructor(logger: PinoLogger);
    canExecute(targetKey: string, options?: CircuitOptions): boolean;
    recordSuccess(targetKey: string): void;
    recordFailure(targetKey: string, options?: CircuitOptions): void;
    getState(targetKey: string): CircuitState;
}
