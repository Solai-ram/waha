import { VaatiMetricsService } from '@waha/vaati/observability/vaati-metrics.service';
import { Response } from 'express';
export declare class VaatiMetricsController {
    private readonly metrics;
    constructor(metrics: VaatiMetricsService);
    getMetrics(res: Response): Promise<void>;
}
