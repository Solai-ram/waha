"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoLabelAssociationsRepository = void 0;
const MongoRepository_1 = require("./MongoRepository");
const LabelAssociationType_1 = require("../../labels/LabelAssociationType");
class MongoLabelAssociationsRepository extends MongoRepository_1.MongoRepository {
    async deleteOne(association) {
        await this.deleteBy({
            type: association.type,
            chatId: association.chatId,
            labelId: association.labelId,
            messageId: association.messageId || null,
        });
    }
    async deleteByLabelId(labelId) {
        await this.deleteBy({ labelId: labelId });
    }
    getAssociationsByLabelId(labelId, type) {
        return this.getAllBy({
            type: type,
            labelId: labelId,
        });
    }
    getAssociationsByChatId(chatId) {
        return this.getAllBy({ chatId: chatId, type: LabelAssociationType_1.LabelAssociationType.Chat });
    }
}
exports.MongoLabelAssociationsRepository = MongoLabelAssociationsRepository;
//# sourceMappingURL=MongoLabelAssociationsRepository.js.map