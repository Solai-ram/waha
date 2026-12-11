import { BulkReplayDeadLetterDto, ReplayDeadLetterDto } from '@waha/vaati/reliability/dlq/dto/dead-letter.dto';
import { VaatiDeadLetterService } from '@waha/vaati/reliability/dlq/vaati-dead-letter.service';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiDeadLetterController {
    private readonly dlqService;
    constructor(dlqService: VaatiDeadLetterService);
    listDeadLetters(auth: VaatiAuthContext, queue?: string, replayed?: string, limit?: string, offset?: string): Promise<{
        items: import("@waha/vaati/types/vaati.types").VaatiDeadLetter[];
        total: number;
    }>;
    getDeadLetter(id: string, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiDeadLetter>;
    replayMessage(id: string, dto: ReplayDeadLetterDto, auth: VaatiAuthContext): Promise<{
        success: boolean;
        newMessageId: string;
    }>;
    bulkReplay(dto: BulkReplayDeadLetterDto, auth: VaatiAuthContext): Promise<{
        replayedCount: number;
        replayedIds: string[];
    }>;
    discard(id: string, auth: VaatiAuthContext): Promise<{
        success: boolean;
    }>;
}
