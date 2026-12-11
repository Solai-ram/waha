import { VaatiTenantStatus } from '@waha/vaati/types/vaati.types';
export declare class CreateTenantDto {
    id: string;
    name: string;
    status?: VaatiTenantStatus;
    rateLimitPerMinute?: number;
    maxQueues?: number;
    maxPayloadBytes?: number;
}
export declare class UpdateTenantStatusDto {
    status: VaatiTenantStatus;
}
export declare class UpdateTenantQuotasDto {
    rateLimitPerMinute?: number;
    maxQueues?: number;
    maxPayloadBytes?: number;
}
