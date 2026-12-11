"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoWebPsqlAuth = void 0;
const esm_1 = require("../../../../../vendor/esm");
const PsqlAuthRepository_1 = require("./PsqlAuthRepository");
const AsyncLock = require('async-lock');
class NoWebPsqlAuth {
    constructor(knex) {
        this.knex = knex;
        this.repository = new PsqlAuthRepository_1.PsqlNowebAuthRepository(knex);
        this.lock = new AsyncLock({
            timeout: 5000,
            maxPending: Infinity,
            maxExecutionTime: 60000,
        });
    }
    async init() {
        await this.repository.init();
        this.creds = await this.repository.getCreds();
        if (!this.creds) {
            this.creds = esm_1.default.b.initAuthCreds();
        }
    }
    methods() {
        return {
            state: {
                creds: this.creds,
                keys: {
                    get: async (type, ids) => {
                        const data = {};
                        await Promise.all(ids.map(async (id) => {
                            if (type === 'session' && this.isMyMainSession(id)) {
                                return;
                            }
                            let value = await this.repository.getCategory(type, id);
                            if (type === 'app-state-sync-key' && value) {
                                value =
                                    esm_1.default.b.WAProto.Message.AppStateSyncKeyData.fromObject(value);
                            }
                            data[id] = value;
                        }));
                        return data;
                    },
                    set: async (data) => {
                        const tasks = [];
                        for (const category of Object.keys(data)) {
                            for (const id of Object.keys(data[category])) {
                                const value = data[category][id];
                                const hasValue = !!value || (value === null || value === void 0 ? void 0 : value.length) === 0;
                                if (hasValue) {
                                    tasks.push(this.repository.saveCategory(category, id, value));
                                }
                                else {
                                }
                            }
                        }
                        await Promise.all(tasks);
                        return;
                    },
                },
            },
            saveCreds: () => {
                return this.lock.acquire('creds', async () => {
                    await this.repository.saveCreds(this.creds);
                });
            },
            close: async () => {
                return await this.knex.destroy();
            },
        };
    }
    isMyMainSession(id) {
        var _a, _b;
        const { user: meId } = esm_1.default.b.jidDecode((_b = (_a = this.creds) === null || _a === void 0 ? void 0 : _a.me) === null || _b === void 0 ? void 0 : _b.id);
        return id == `${meId}.0`;
    }
}
exports.NoWebPsqlAuth = NoWebPsqlAuth;
//# sourceMappingURL=NoWebPsqlAuth.js.map