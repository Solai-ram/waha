"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlChatRepository = void 0;
const schemas_1 = require("../schemas");
const SqlChatMethods_1 = require("../sql/SqlChatMethods");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
const Paginator_1 = require("../../../../../utils/Paginator");
class ChatPaginator extends Paginator_1.KnexPaginator {
    constructor() {
        super(...arguments);
        this.indexes = ['id', 'conversationTimestamp'];
    }
}
class PsqlChatRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    constructor() {
        super(...arguments);
        this.Paginator = ChatPaginator;
    }
    get schema() {
        return schemas_1.NowebChatSchema;
    }
    get methods() {
        return new SqlChatMethods_1.SqlChatMethods(this);
    }
    getAllWithMessages(pagination, broadcast, filter, merge) {
        return this.methods.getAllWithMessages(pagination, broadcast, filter, merge);
    }
}
exports.PsqlChatRepository = PsqlChatRepository;
//# sourceMappingURL=PsqlChatRepository.js.map