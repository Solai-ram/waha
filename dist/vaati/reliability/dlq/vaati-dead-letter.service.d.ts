import { VaatiPublisherService } from '@waha/vaati/broker/publisher/vaati-publisher.service';
import { AuditLogRepository } from '@waha/vaati/repositories/audit-log.repository';
import { DeadLetterRepository } from '@waha/vaati/repositories/dead-letter.repository';
import { VaatiAuthContext, VaatiDeadLetter } from '@waha/vaati/types/vaati.types';
import { PinoLogger } from 'nestjs-pino';
import { BulkReplayDeadLetterDto, ReplayDeadLetterDto } from './dto/dead-letter.dto';
export declare class VaatiDeadLetterService {
    private readonly dlqRepo;
    private readonly publisherService;
    private readonly auditRepo;
    private readonly logger;
    constructor(dlqRepo: DeadLetterRepository, publisherService: VaatiPublisherService, auditRepo: AuditLogRepository, logger: PinoLogger);
    listDeadLetters(tenantId: string, options?: {
        queue?: string;
        replayed?: boolean;
        limit?: number;
        offset?: number;
    }): Promise<{
        items: VaatiDeadLetter[];
        total: number;
    }>;
    getDeadLetter(tenantId: string, id: string): Promise<VaatiDeadLetter>;
    replayMessage(tenantId: string, id: string, dto?: ReplayDeadLetterDto, auth?: VaatiAuthContext): Promise<{
        success: boolean;
        newMessageId: string;
    }>;
    bulkReplay(tenantId: string, filter: BulkReplayDeadLetterDto, auth: VaatiAuthContext): Promise<{
        replayedCount: number;
        replayedIds: string[];
    }>;
    discard(tenantId: string, id: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
    }>;
}
