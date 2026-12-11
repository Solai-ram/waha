"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sqlite3GroupMemberTagsRepository = void 0;
const schemas_1 = require("../schemas");
const NOWEBSqlite3KVRepository_1 = require("./NOWEBSqlite3KVRepository");
class Sqlite3GroupMemberTagsRepository extends NOWEBSqlite3KVRepository_1.NOWEBSqlite3KVRepository {
    get schema() {
        return schemas_1.NowebGroupMemberTagsSchema;
    }
    getAllByGroup(groupId) {
        return this.getAllBy({ groupId: groupId });
    }
    deleteByGroup(groupId) {
        return this.deleteBy({ groupId: groupId });
    }
}
exports.Sqlite3GroupMemberTagsRepository = Sqlite3GroupMemberTagsRepository;
//# sourceMappingURL=Sqlite3GroupMemberTagsRepository.js.map