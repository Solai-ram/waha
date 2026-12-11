"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WPPAuthFactory = void 0;
const MongoStore_1 = require("../../storage/mongo/MongoStore");
const PsqlStore_1 = require("../../storage/psql/PsqlStore");
const LocalStore_1 = require("../../storage/LocalStore");
const StreamZipper_1 = require("../webjs/StreamZipper");
const ZipUnzipZipper_1 = require("../webjs/ZipUnzipZipper");
const WPPAuthManager_1 = require("./WPPAuthManager");
const WPPMongoStore_1 = require("./WPPMongoStore");
const WPPPsqlStore_1 = require("./WPPPsqlStore");
class WPPAuthFactory {
    async build(store, sessionName, userDataDir, loggerBuilder, getStatus) {
        if (store instanceof LocalStore_1.LocalStore) {
            return null;
        }
        if (store instanceof MongoStore_1.MongoStore) {
            return this.buildMongo(store, sessionName, userDataDir, loggerBuilder, getStatus);
        }
        if (store instanceof PsqlStore_1.PsqlStore) {
            return this.buildPsql(store, sessionName, userDataDir, loggerBuilder, getStatus);
        }
        throw new Error(`WPPAuthFactory: unsupported store type '${store.constructor.name}'`);
    }
    buildMongo(store, sessionName, userDataDir, loggerBuilder, getStatus) {
        const logger = loggerBuilder.child({ name: WPPMongoStore_1.WPPMongoStore.name });
        const wppStore = new WPPMongoStore_1.WPPMongoStore(store, sessionName, logger);
        return this.buildManager(wppStore, sessionName, userDataDir, loggerBuilder, getStatus);
    }
    async buildPsql(store, sessionName, userDataDir, loggerBuilder, getStatus) {
        const logger = loggerBuilder.child({ name: WPPPsqlStore_1.WPPPsqlStore.name });
        const wppStore = await WPPPsqlStore_1.WPPPsqlStore.build(store, sessionName, logger);
        return this.buildManager(wppStore, sessionName, userDataDir, loggerBuilder, getStatus);
    }
    buildManager(wppStore, sessionName, userDataDir, loggerBuilder, getStatus) {
        const logger = loggerBuilder.child({ name: WPPAuthManager_1.WPPAuthManager.name });
        const zipper = this.getZipper(logger);
        return new WPPAuthManager_1.WPPAuthManager(wppStore, sessionName, userDataDir, zipper, logger, getStatus);
    }
    getZipper(logger) {
        if (process.env.WAHA_ZIPPER === 'ZIPUNZIP') {
            logger.debug('Using ZipUnzipZipper');
            return new ZipUnzipZipper_1.ZipUnzipZipper();
        }
        logger.debug('Using StreamZipper');
        return new StreamZipper_1.StreamZipper();
    }
}
exports.WPPAuthFactory = WPPAuthFactory;
//# sourceMappingURL=WPPAuthFactory.js.map