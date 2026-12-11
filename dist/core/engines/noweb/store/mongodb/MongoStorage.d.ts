import { IGroupRepository } from '@waha/core/engines/noweb/store/IGroupRepository';
import { ILabelAssociationRepository } from '@waha/core/engines/noweb/store/ILabelAssociationsRepository';
import { ILabelsRepository } from '@waha/core/engines/noweb/store/ILabelsRepository';
import { INowebGroupMemberTagsRepository } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import { INowebLidPNRepository } from '@waha/core/engines/noweb/store/INowebLidPNRepository';
import { INowebStorage } from '@waha/core/engines/noweb/store/INowebStorage';
import { Schema } from '@waha/core/storage/Schema';
import { Db } from 'mongodb';
import { MongoChatRepository } from './MongoChatRepository';
import { MongoContactRepository } from './MongoContactRepository';
import { MongoMessagesRepository } from './MongoMessagesRepository';
export declare class MongoStorage extends INowebStorage {
    private db;
    private readonly tables;
    constructor(db: Db);
    init(): Promise<void>;
    upsertIndexes(): Promise<void>;
    close(): Promise<void>;
    getContactsRepository(): MongoContactRepository;
    getChatRepository(): MongoChatRepository;
    getGroupRepository(): IGroupRepository;
    getMessagesRepository(): MongoMessagesRepository;
    getLabelsRepository(): ILabelsRepository;
    getLabelAssociationRepository(): ILabelAssociationRepository;
    getSchema(name: string): Schema;
    getLidPNRepository(): INowebLidPNRepository;
    getGroupMemberTagsRepository(): INowebGroupMemberTagsRepository;
}
