"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlGroupMemberTagsRepository = void 0;
const schemas_1 = require("../schemas");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class PsqlGroupMemberTagsRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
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
exports.PsqlGroupMemberTagsRepository = PsqlGroupMemberTagsRepository;
//# sourceMappingURL=PsqlGroupMemberTagsRepository.js.map