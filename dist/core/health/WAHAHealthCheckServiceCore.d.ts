import { HealthCheckResult, HealthCheckService } from '@nestjs/terminus';
import type { HealthIndicatorFunction } from '@nestjs/terminus/dist/health-indicator';
import { MediaLocalStorageConfig } from '@waha/core/media/local/MediaLocalStorageConfig';
import { WhatsappConfigService } from '../../config.service';
import { SessionManager } from '../abc/manager.abc';
import { WAHAHealthCheckService } from '../abc/WAHAHealthCheckService';
import { CheckFreeDiskSpaceIndicator } from './CheckFreeDiskSpaceIndicator';
import { MongoStoreHealthIndicator } from './MongoStoreHealthIndicator';
export declare class WAHAHealthCheckServiceCore extends WAHAHealthCheckService {
    protected sessionManager: SessionManager;
    protected health: HealthCheckService;
    protected config: WhatsappConfigService;
    protected mongoStoreHealthIndicator: MongoStoreHealthIndicator;
    protected checkFreeDiskSpaceIndicator: CheckFreeDiskSpaceIndicator;
    protected mediaLocalStorageConfig: MediaLocalStorageConfig;
    constructor(sessionManager: SessionManager, health: HealthCheckService, config: WhatsappConfigService, mongoStoreHealthIndicator: MongoStoreHealthIndicator, checkFreeDiskSpaceIndicator: CheckFreeDiskSpaceIndicator, mediaLocalStorageConfig: MediaLocalStorageConfig);
    check(): Promise<HealthCheckResult>;
    getIndicators(): HealthIndicatorFunction[];
}
