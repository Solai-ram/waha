"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NowebStorageFactoryCore = void 0;
const LocalStore_1 = require("../../../storage/LocalStore");
const MongoStore_1 = require("../../../storage/mongo/MongoStore");
const PsqlStore_1 = require("../../../storage/psql/PsqlStore");
const MongoStorage_1 = require("./mongodb/MongoStorage");
const PsqlStorage_1 = require("./psql/PsqlStorage");
const Sqlite3Storage_1 = require("./sqlite3/Sqlite3Storage");
class NowebStorageFactoryCore {
    createStorage(store, name) {
        if (store instanceof MongoStore_1.MongoStore) {
            return this.buildStorageMongo(store, name);
        }
        if (store instanceof PsqlStore_1.PsqlStore) {
            return this.buildPsql(store, name);
        }
        if (store instanceof LocalStore_1.LocalStore) {
            return this.buildStorageSqlite3(store, name);
        }
        throw new Error(`Unsupported store type '${store.constructor.name}'`);
    }
    buildStorageMongo(store, name) {
        const db = store.getSessionDb(name);
        return new MongoStorage_1.MongoStorage(db);
    }
    buildPsql(store, name) {
        const knex = store.buildSessionKnex(name, 'Session/Storage');
        return new PsqlStorage_1.PsqlStorage(knex);
    }
    buildStorageSqlite3(store, name) {
        const filePath = store.getFilePath(name, 'store.sqlite3');
        return new Sqlite3Storage_1.Sqlite3Storage(filePath);
    }
}
exports.NowebStorageFactoryCore = NowebStorageFactoryCore;
//# sourceMappingURL=NowebStorageFactoryCore.js.map