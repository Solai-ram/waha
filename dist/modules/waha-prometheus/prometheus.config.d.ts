import { ConfigService } from '@nestjs/config';
import { WAHAEvents } from '@waha/structures/enums.dto';
import * as Joi from 'joi';
import { PinoLogger } from 'nestjs-pino';
export declare const PrometheusEnvSchema: Joi.ObjectSchema<any>;
export declare function isPrometheusEnabled(env: NodeJS.ProcessEnv): boolean;
export declare function getPrometheusPath(): string;
export declare class PrometheusConfigService {
    private configService;
    private logger;
    private eventUnmask;
    constructor(configService: ConfigService, logger: PinoLogger);
    get path(): string;
    get metricPrefix(): string;
    get httpDurationBuckets(): number[];
    get events(): WAHAEvents[];
    get credentials(): [string, string] | null;
}
