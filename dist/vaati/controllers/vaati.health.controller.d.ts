import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
export declare class VaatiHealthController {
    private readonly config;
    private readonly db;
    constructor(config: VaatiConfigService, db: VaatiDatabaseService);
    getHealth(): Promise<{
        status: string;
        platform: string;
        timestamp: string;
        uptimeSeconds: number;
        database: {
            status: string;
            type: "pg" | "better-sqlite3";
            error: string;
        };
        memory: {
            rssBytes: number;
            heapUsedBytes: number;
            heapTotalBytes: number;
        };
    }>;
    getLiveness(): Promise<{
        status: string;
        uptimeSeconds: number;
        timestamp: string;
    }>;
    getReadiness(): Promise<{
        status: string;
        database: string;
        timestamp: string;
    }>;
}
