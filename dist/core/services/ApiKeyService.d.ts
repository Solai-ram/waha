import { SessionManager } from '@waha/core/abc/manager.abc';
import { ApiKey } from '@waha/core/storage/IApiKeyRepository';
import { ApiKeyDTO, ApiKeyRequest } from '@waha/structures/apikeys.dto';
export declare class ApiKeyService {
    private readonly manager;
    private readonly repository;
    constructor(manager: SessionManager);
    create(body: ApiKeyRequest, appId?: string): Promise<ApiKeyDTO>;
    private createOrGetScopedKey;
    createOrGetMediaKey(session: string): Promise<ApiKeyDTO>;
    createOrGetControlKey(session: string): Promise<ApiKeyDTO>;
    list(): Promise<ApiKeyDTO[]>;
    update(id: string, body: ApiKeyRequest): Promise<ApiKeyDTO>;
    delete(id: string): Promise<{
        result: true;
    }>;
    createForApp(body: ApiKeyRequest, appId: string): Promise<ApiKeyDTO>;
    deleteForApp(id: string): Promise<void>;
    updateForApp(id: string, updates: Partial<Pick<ApiKey, 'isActive' | 'actions'>>): Promise<void>;
    getById(id: string): Promise<ApiKeyDTO | null>;
    private toDTO;
}
