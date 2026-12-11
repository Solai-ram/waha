import { Counter, Gauge, Histogram, Registry } from '@prometheus-io/client';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
export declare class VaatiMetricsService {
    private readonly config;
    readonly registry: Registry;
    readonly contentType = "text/plain; version=0.0.4; charset=utf-8";
    readonly messagesPublishedTotal: Counter<'tenant' | 'exchange' | 'status'>;
    readonly messagesRoutedTotal: Counter<'tenant' | 'exchange' | 'queue'>;
    readonly messagesConsumedTotal: Counter<'tenant' | 'queue' | 'status'>;
    readonly processingDurationSeconds: Histogram<'tenant' | 'queue'>;
    readonly queueDepth: Gauge<'tenant' | 'queue' | 'state'>;
    readonly deadLettersTotal: Gauge<'tenant' | 'queue'>;
    readonly activeWorkersTotal: Gauge<'tenant' | 'queue'>;
    constructor(config: VaatiConfigService);
    recordPublished(tenant: string, exchange: string, status: string): void;
    recordRouted(tenant: string, exchange: string, queue: string): void;
    recordConsumed(tenant: string, queue: string, status: 'ack' | 'retry' | 'dead_letter'): void;
    observeDuration(tenant: string, queue: string, durationSeconds: number): void;
    setQueueDepth(tenant: string, queue: string, state: string, count: number): void;
    render(): Promise<string>;
}
