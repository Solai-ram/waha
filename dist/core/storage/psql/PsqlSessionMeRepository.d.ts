import { ISessionMeRepository } from '@waha/core/storage/ISessionMeRepository';
import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
import { MeInfo } from '@waha/structures/sessions.dto';
declare class SessionMeInfo {
    id: string;
    me?: MeInfo;
}
export declare class PsqlSessionMeRepository extends PsqlKVRepository<SessionMeInfo> implements ISessionMeRepository {
    constructor(store: PsqlStore);
    get schema(): import("../Schema").Schema;
    get migrations(): string[];
    upsertMe(sessionName: string, me: MeInfo): Promise<void>;
    getMe(sessionName: string): Promise<MeInfo | null>;
    getMeBySessions(sessionNames: string[]): Promise<Map<string, MeInfo | null>>;
    removeMe(sessionName: string): Promise<void>;
    protected validateSchema(): Promise<void>;
}
export {};
