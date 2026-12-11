"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebJSAuthFactory = void 0;
const LocalAuth_1 = require("./LocalAuth");
const LocalStore_1 = require("../../storage/LocalStore");
const RemoteAuth_1 = require("./RemoteAuth");
const StreamZipper_1 = require("./StreamZipper");
const WebJSMongoAuth_1 = require("./WebJSMongoAuth");
const ZipUnzipZipper_1 = require("./ZipUnzipZipper");
const MongoStore_1 = require("../../storage/mongo/MongoStore");
const PsqlStore_1 = require("../../storage/psql/PsqlStore");
const WebJSPsqlAuth_1 = require("./WebJSPsqlAuth");
class WebJSAuthFactory {
    async buildAuth(store, name, loggerBuilder) {
        if (store instanceof MongoStore_1.MongoStore)
            return this.buildMongoAuth(store, name, loggerBuilder);
        if (store instanceof PsqlStore_1.PsqlStore)
            return await this.buildPsql(store, name, loggerBuilder);
        if (store instanceof LocalStore_1.LocalStore)
            return this.buildLocalAuth(store, name, loggerBuilder);
        throw new Error(`Unsupported store type '${store.constructor.name}'`);
    }
    buildLocalAuth(store, name, loggerBuilder) {
        const logger = loggerBuilder.child({ name: LocalAuth_1.LocalAuth.name });
        return new LocalAuth_1.LocalAuth({
            clientId: name,
            dataPath: store.getSessionDirectory(name),
            logger: logger,
            rmMaxRetries: undefined,
        });
    }
    async buildPsql(store, name, loggerBuilder) {
        const logger = loggerBuilder.child({ name: WebJSPsqlAuth_1.WebJSPsqlAuth.name });
        const knex = store.buildSessionKnex(name, 'Session/Auth');
        const authStore = new WebJSPsqlAuth_1.WebJSPsqlAuth(knex, logger);
        await authStore.init();
        const zipper = this.getAvailableZipper(logger);
        return new RemoteAuth_1.RemoteAuth({
            backupSyncIntervalMs: 60 * 1000,
            clientId: name,
            dataPath: null,
            logger: loggerBuilder.child({ name: RemoteAuth_1.RemoteAuth.name }),
            store: authStore,
            zipper: zipper,
        });
    }
    buildMongoAuth(store, name, loggerBuilder) {
        const logger = loggerBuilder.child({ name: WebJSMongoAuth_1.WebJSMongoAuth.name });
        const authStore = new WebJSMongoAuth_1.WebJSMongoAuth(name, store, logger);
        const zipper = this.getAvailableZipper(logger);
        return new RemoteAuth_1.RemoteAuth({
            backupSyncIntervalMs: 60 * 1000,
            clientId: name,
            dataPath: null,
            logger: loggerBuilder.child({ name: RemoteAuth_1.RemoteAuth.name }),
            store: authStore,
            zipper: zipper,
        });
    }
    getAvailableZipper(logger) {
        if (process.env.WAHA_ZIPPER == 'ZIPUNZIP') {
            logger.debug('Using ZipUnzipZipper');
            return new ZipUnzipZipper_1.ZipUnzipZipper();
        }
        logger.debug('Using StreamZipper');
        return new StreamZipper_1.StreamZipper();
    }
}
exports.WebJSAuthFactory = WebJSAuthFactory;
//# sourceMappingURL=WebJSAuthFactory.js.map