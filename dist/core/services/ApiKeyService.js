"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyService = void 0;
const common_1 = require("@nestjs/common");
const ids_1 = require("../../utils/ids");
const MEDIA_KEY_ACTIONS = {
    read: false,
    send: false,
    control: false,
    setting: false,
    app: false,
    delete: false,
};
const CONTROL_KEY_ACTIONS = {
    read: false,
    send: false,
    control: true,
    setting: false,
    app: false,
    delete: false,
};
function CheckInvariant(apiKey) {
    if (apiKey.isAdmin && apiKey.session) {
        throw new common_1.UnprocessableEntityException('Session is not allowed for admin keys');
    }
    if (!apiKey.isAdmin && !apiKey.session) {
        throw new common_1.UnprocessableEntityException('Either isAdmin must be true or session must be provided');
    }
    if (apiKey.actions && !apiKey.session) {
        throw new common_1.UnprocessableEntityException('Actions are only allowed for session-scoped keys');
    }
}
class ApiKeyService {
    constructor(manager) {
        this.manager = manager;
        this.repository = manager.apiKeyRepository;
    }
    async create(body, appId) {
        var _a;
        CheckInvariant(body);
        if (body.session) {
            const exists = await this.manager.exists(body.session);
            if (!exists) {
                throw new common_1.UnprocessableEntityException(`Session "${body.session}" does not exist`);
            }
        }
        let apikey = null;
        for (let i = 0; i < 5; i++) {
            apikey = {
                id: (0, ids_1.generatePrefixedId)('key_id'),
                key: `key_${(0, ids_1.generateSecret)(32)}`,
                isActive: body.isActive,
                isAdmin: body.isAdmin,
                session: body.session,
                actions: (_a = body.actions) !== null && _a !== void 0 ? _a : null,
                app_id: appId !== null && appId !== void 0 ? appId : null,
            };
            const idExists = await this.repository.getById(apikey.id);
            if (idExists) {
                continue;
            }
            const keyExists = await this.repository.getByKey(apikey.key);
            if (keyExists) {
                continue;
            }
            break;
        }
        if (!apikey) {
            throw new common_1.UnprocessableEntityException(`Failed to generate API key, try again`);
        }
        CheckInvariant(apikey);
        await this.repository.upsert(apikey);
        return this.toDTO(apikey);
    }
    async createOrGetScopedKey(session, variant, actions) {
        const exists = await this.manager.exists(session);
        if (!exists) {
            throw new common_1.UnprocessableEntityException(`Session "${session}" does not exist`);
        }
        const id = `key_id_${variant}_${session}`;
        const existing = await this.repository.getById(id);
        if (existing) {
            return this.toDTO(existing);
        }
        const apikey = {
            id: id,
            key: `key_${(0, ids_1.generateSecret)(32)}`,
            isActive: true,
            isAdmin: false,
            session: session,
            actions: actions,
            app_id: null,
        };
        CheckInvariant(apikey);
        await this.repository.upsert(apikey);
        return this.toDTO(apikey);
    }
    async createOrGetMediaKey(session) {
        return this.createOrGetScopedKey(session, 'media', MEDIA_KEY_ACTIONS);
    }
    async createOrGetControlKey(session) {
        return this.createOrGetScopedKey(session, 'control', CONTROL_KEY_ACTIONS);
    }
    async list() {
        const keys = await this.repository.list();
        return keys.map((key) => this.toDTO(key));
    }
    async update(id, body) {
        var _a;
        const existing = await this.repository.getById(id);
        if (!existing) {
            throw new common_1.NotFoundException('API key not found');
        }
        if (existing.app_id) {
            throw new common_1.UnprocessableEntityException(`This API key is managed by app '${existing.app_id}'. Update the app instead of the key.`);
        }
        const apikey = Object.assign(Object.assign({}, existing), { isActive: body.isActive, isAdmin: body.isAdmin, session: body.session, actions: (_a = body.actions) !== null && _a !== void 0 ? _a : null });
        CheckInvariant(apikey);
        if (apikey.session) {
            const exists = await this.manager.exists(apikey.session);
            if (!exists) {
                throw new common_1.UnprocessableEntityException(`Session "${apikey.session}" does not exist`);
            }
        }
        CheckInvariant(apikey);
        await this.repository.upsert(apikey);
        return this.toDTO(apikey);
    }
    async delete(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            throw new common_1.NotFoundException('API key not found');
        }
        if (existing.app_id) {
            const appExists = await this.manager.store
                .getWAHADatabase()('apps')
                .where('id', existing.app_id)
                .first();
            if (appExists) {
                throw new common_1.UnprocessableEntityException(`This API key is managed by app '${existing.app_id}'. Delete the app instead of the key.`);
            }
        }
        await this.repository.deleteById(id);
        return { result: true };
    }
    async createForApp(body, appId) {
        return this.create(body, appId);
    }
    async deleteForApp(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return;
        }
        await this.repository.deleteById(id);
    }
    async updateForApp(id, updates) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return;
        }
        await this.repository.upsert(Object.assign(Object.assign({}, existing), updates));
    }
    async getById(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return null;
        }
        return this.toDTO(existing);
    }
    toDTO(apikey) {
        return {
            id: apikey.id,
            key: apikey.key,
            isActive: apikey.isActive,
            isAdmin: apikey.isAdmin,
            session: apikey.session,
            actions: apikey.actions,
        };
    }
}
exports.ApiKeyService = ApiKeyService;
//# sourceMappingURL=ApiKeyService.js.map