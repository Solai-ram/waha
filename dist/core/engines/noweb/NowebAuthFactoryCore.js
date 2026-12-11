"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NowebAuthFactoryCore = void 0;
const LocalStore_1 = require("../../storage/LocalStore");
const MongoStore_1 = require("../../storage/mongo/MongoStore");
const PsqlStore_1 = require("../../storage/psql/PsqlStore");
const jsonutils_1 = require("../../utils/jsonutils");
const path_1 = require("path");
const NoWebMongoDbAuth_1 = require("./store/mongodb/NoWebMongoDbAuth");
const NoWebPsqlAuth_1 = require("./store/psql/NoWebPsqlAuth");
const useMultiFileAuthState_1 = require("./useMultiFileAuthState");
class NowebAuthFactoryCore {
    buildAuth(store, name) {
        if (store instanceof MongoStore_1.MongoStore)
            return this.buildMongoAuth(store, name);
        if (store instanceof PsqlStore_1.PsqlStore)
            return this.buildPsql(store, name);
        if (store instanceof LocalStore_1.LocalStore)
            return this.buildLocalAuth(store, name);
        throw new Error(`Unsupported store type '${store.constructor.name}'`);
    }
    async buildMongoAuth(store, name) {
        const db = store.getSessionDb(name);
        const authStore = new NoWebMongoDbAuth_1.NoWebMongoDbAuth(db);
        await authStore.init();
        return authStore.methods();
    }
    async buildPsql(store, name) {
        const knex = store.buildSessionKnex(name, 'Session/Auth');
        const authStore = new NoWebPsqlAuth_1.NoWebPsqlAuth(knex);
        await authStore.init();
        return authStore.methods();
    }
    async buildLocalAuth(store, name) {
        await this.makeCredsJsonValid(store, name);
        await store.init(name);
        const authFolder = store.getSessionDirectory(name);
        const { state, saveCreds, close } = await (0, useMultiFileAuthState_1.useMultiFileAuthState)(authFolder);
        return { state, saveCreds, close };
    }
    async makeCredsJsonValid(store, name) {
        try {
            await store.init(name);
            const authFolder = store.getSessionDirectory(name);
            const credsPath = (0, path_1.join)(authFolder, 'creds.json');
            await (0, jsonutils_1.makeSureJsonFile)(credsPath);
        }
        catch (error) {
            console.error('Failed to fix "creds.json" file, continue...', error);
        }
    }
}
exports.NowebAuthFactoryCore = NowebAuthFactoryCore;
//# sourceMappingURL=NowebAuthFactoryCore.js.map