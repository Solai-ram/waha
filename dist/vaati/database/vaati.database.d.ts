import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { VaatiConfigService } from '@waha/vaati/config/vaati.config';
import { Knex as KnexType } from 'knex';
import { PinoLogger } from 'nestjs-pino';
export declare function hashApiKey(key: string): string;
export declare class VaatiDatabaseService implements OnModuleInit, OnModuleDestroy {
    private readonly config;
    private readonly logger;
    knex: KnexType;
    constructor(config: VaatiConfigService, logger: PinoLogger);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    private initDatabase;
    private seedDefaults;
}
