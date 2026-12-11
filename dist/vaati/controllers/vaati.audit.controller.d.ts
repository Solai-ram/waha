import { AuditQueryDto } from '@waha/vaati/observability/dto/audit-query.dto';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiAuditController {
    private readonly auditRepo;
    constructor(auditRepo: AuditLogRepository);
    getAuditLogs(auth: VaatiAuthContext, query: AuditQueryDto): Promise<{
        total: number;
        items: import("@waha/vaati/types/vaati.types").VaatiAuditLog[];
    }>;
}
