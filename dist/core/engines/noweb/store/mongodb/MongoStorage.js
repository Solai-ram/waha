"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoStorage = void 0;
const INowebStorage_1 = require("../INowebStorage");
const metadata_1 = require("../metadata");
const schemas_1 = require("../schemas");
const MongoGroupRepository_1 = require("./MongoGroupRepository");
const MongoLabelAssociationsRepository_1 = require("./MongoLabelAssociationsRepository");
const MongoLabelsRepository_1 = require("./MongoLabelsRepository");
const MongoGroupMemberTagsRepository_1 = require("./MongoGroupMemberTagsRepository");
const MongoLidPNRepository_1 = require("./MongoLidPNRepository");
const MongoChatRepository_1 = require("./MongoChatRepository");
const MongoContactRepository_1 = require("./MongoContactRepository");
const MongoMessagesRepository_1 = require("./MongoMessagesRepository");
var Order;
(function (Order) {
    Order[Order["ASC"] = 1] = "ASC";
    Order[Order["DESC"] = -1] = "DESC";
})(Order || (Order = {}));
class MongoStorage extends INowebStorage_1.INowebStorage {
    constructor(db) {
        super();
        this.db = db;
        this.tables = schemas_1.NOWEB_STORE_SCHEMA;
    }
    async init() {
        await this.upsertIndexes();
        return;
    }
    async upsertIndexes() {
        await this.db
            .collection('contacts')
            .createIndex({ id: Order.ASC }, { unique: true });
        await this.db
            .collection('chats')
            .createIndex({ id: Order.ASC }, { unique: true });
        await this.db
            .collection('chats')
            .createIndex({ conversationTimestamp: Order.ASC });
        await this.db
            .collection('chats')
            .createIndex({ conversationTimestamp: Order.DESC });
        await this.db
            .collection('groups')
            .createIndex({ id: Order.ASC }, { unique: true });
        await this.db
            .collection('messages')
            .createIndex({ id: Order.ASC }, { unique: true });
        await this.db
            .collection('messages')
            .createIndex({ jid: Order.ASC, id: Order.ASC }, { unique: true });
        await this.db
            .collection('messages')
            .createIndex({ jid: Order.ASC, messageTimestamp: Order.ASC });
        await this.db
            .collection('messages')
            .createIndex({ jid: Order.ASC, messageTimestamp: Order.DESC });
        await this.db
            .collection('messages')
            .createIndex({ messageTimestamp: Order.ASC });
        await this.db
            .collection('messages')
            .createIndex({ messageTimestamp: Order.DESC });
        await this.db.collection('labels').createIndex({ id: 1 }, { unique: true });
        await this.db
            .collection('labelAssociations')
            .createIndex({ id: 1 }, { unique: true });
        await this.db
            .collection('labelAssociations')
            .createIndex({ type: 1, labelId: 1 });
        await this.db
            .collection('labelAssociations')
            .createIndex({ type: 1, chatId: 1 });
        await this.db
            .collection('labelAssociations')
            .createIndex({ type: 1, messageId: 1 });
        await this.db
            .collection('group_member_tags')
            .createIndex({ id: 1 }, { unique: true });
        await this.db.collection('group_member_tags').createIndex({ groupId: 1 });
        return;
    }
    async close() {
        return;
    }
    getContactsRepository() {
        return new MongoContactRepository_1.MongoContactRepository(this.db, this.getSchema('contacts'));
    }
    getChatRepository() {
        return new MongoChatRepository_1.MongoChatRepository(this.db, this.getSchema('chats'));
    }
    getGroupRepository() {
        return new MongoGroupRepository_1.MongoGroupRepository(this.db, this.getSchema('groups'));
    }
    getMessagesRepository() {
        return new MongoMessagesRepository_1.MongoMessagesRepository(this.db, this.getSchema('messages'), metadata_1.NowebMessagesMetadata);
    }
    getLabelsRepository() {
        return new MongoLabelsRepository_1.MongoLabelsRepository(this.db, this.getSchema('labels'));
    }
    getLabelAssociationRepository() {
        return new MongoLabelAssociationsRepository_1.MongoLabelAssociationsRepository(this.db, this.getSchema('labelAssociations'), metadata_1.NowebLabelAssociationsMetadata);
    }
    getSchema(name) {
        const schema = this.tables.find((table) => table.name === name);
        if (!schema) {
            throw new Error(`Schema not found: ${name}`);
        }
        return schema;
    }
    getLidPNRepository() {
        return new MongoLidPNRepository_1.MongoLidPNRepository(this.db, this.getSchema('lid_map'));
    }
    getGroupMemberTagsRepository() {
        return new MongoGroupMemberTagsRepository_1.MongoGroupMemberTagsRepository(this.db, this.getSchema('group_member_tags'));
    }
}
exports.MongoStorage = MongoStorage;
//# sourceMappingURL=MongoStorage.js.map