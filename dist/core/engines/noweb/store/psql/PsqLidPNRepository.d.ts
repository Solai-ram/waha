import { INowebLidPNRepository, LidToPN } from '@waha/core/engines/noweb/store/INowebLidPNRepository';
import { LidPaginator } from '@waha/core/engines/noweb/store/sqlite3/Sqlite3LidPNRepository';
import { LimitOffsetParams } from '@waha/structures/pagination.dto';
import { NOWEBPsqlKVRepository } from './NOWEBPsqlKVRepository';
export declare class PsqlLidPNRepository extends NOWEBPsqlKVRepository<LidToPN> implements INowebLidPNRepository {
    protected Paginator: typeof LidPaginator;
    get schema(): import("../../../../storage/Schema").Schema;
    saveLids(lids: LidToPN[]): Promise<void>;
    getAllLids(pagination?: LimitOffsetParams): Promise<LidToPN[]>;
    getLidsCount(): Promise<number>;
    findLidByPN(pn: string): Promise<string | null>;
    findPNByLid(lid: string): Promise<string | null>;
}
