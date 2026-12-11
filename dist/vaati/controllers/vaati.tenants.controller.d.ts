import { CreateTenantDto, UpdateTenantQuotasDto, UpdateTenantStatusDto } from '@waha/vaati/dto/tenant.dto';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { TenantRepository } from '@waha/vaati/repositories/tenant.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiTenantsController {
    private readonly tenantRepo;
    private readonly auditRepo;
    constructor(tenantRepo: TenantRepository, auditRepo: AuditLogRepository);
    createTenant(dto: CreateTenantDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiTenant>;
    listTenants(): Promise<import("@waha/vaati/types/vaati.types").VaatiTenant[]>;
    getTenant(id: string): Promise<import("@waha/vaati/types/vaati.types").VaatiTenant>;
    updateStatus(id: string, dto: UpdateTenantStatusDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiTenant>;
    updateQuotas(id: string, dto: UpdateTenantQuotasDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiTenant>;
}
