import { IChatRepository } from '@waha/core/engines/noweb/store/IChatRepository';
import { IContactRepository } from '@waha/core/engines/noweb/store/IContactRepository';
import { IGroupRepository } from '@waha/core/engines/noweb/store/IGroupRepository';
import { ILabelAssociationRepository } from '@waha/core/engines/noweb/store/ILabelAssociationsRepository';
import { ILabelsRepository } from '@waha/core/engines/noweb/store/ILabelsRepository';
import { IMessagesRepository } from '@waha/core/engines/noweb/store/IMessagesRepository';
import { INowebGroupMemberTagsRepository } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import { INowebLidPNRepository } from '@waha/core/engines/noweb/store/INowebLidPNRepository';
import { INowebStorage } from '@waha/core/engines/noweb/store/INowebStorage';
import Knex from 'knex';
export declare class PsqlStorage extends INowebStorage {
    private knex;
    private lidRepository;
    constructor(knex: Knex.Knex);
    init(): Promise<void>;
    private migrate;
    private migration0001init;
    close(): Promise<void>;
    getContactsRepository(): IContactRepository;
    getChatRepository(): IChatRepository;
    getGroupRepository(): IGroupRepository;
    getMessagesRepository(): IMessagesRepository;
    getLabelsRepository(): ILabelsRepository;
    getLabelAssociationRepository(): ILabelAssociationRepository;
    getGroupMemberTagsRepository(): INowebGroupMemberTagsRepository;
    getLidPNRepository(): INowebLidPNRepository;
    private getLidRepository;
}
