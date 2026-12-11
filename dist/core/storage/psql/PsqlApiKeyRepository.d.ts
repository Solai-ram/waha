import { ApiKey, IApiKeyRepository } from '@waha/core/storage/IApiKeyRepository';
import { PsqlKVRepository } from '@waha/core/storage/psql/PsqlKVRepository';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
export declare class PsqlApiKeyRepository extends PsqlKVRepository<ApiKey> implements IApiKeyRepository {
    get schema(): import("../Schema").Schema;
    get migrations(): string[];
    get metadata(): Map<string, (entity: ApiKey) => any>;
    constructor(store: PsqlStore);
    list(): Promise<ApiKey[]>;
    upsert(key: ApiKey): Promise<ApiKey>;
    getActiveByKey(key: string): Promise<ApiKey | null>;
    getById(id: string): Promise<ApiKey | null>;
    getByKey(key: string): Promise<ApiKey | null>;
    deleteBySession(session: string): Promise<void>;
    protected validateSchema(): Promise<void>;
}
