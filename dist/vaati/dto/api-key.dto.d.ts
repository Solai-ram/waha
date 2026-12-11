import { VaatiRole } from '@waha/vaati/types/vaati.types';
export declare class CreateApiKeyDto {
    tenantId: string;
    role: VaatiRole;
    allowedExchanges?: string[];
    allowedQueues?: string[];
    expiresAt?: Date;
}
