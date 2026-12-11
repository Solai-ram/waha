import { GetChatMessagesFilter } from '@waha/structures/chats.dto';
import { PaginationParams } from '@waha/structures/pagination.dto';
import { IMessagesRepository } from '../../../../../core/engines/noweb/store/IMessagesRepository';
import { MongoRepository } from './MongoRepository';
export declare class MongoMessagesRepository extends MongoRepository<any> implements IMessagesRepository {
    upsert(messages: any[]): Promise<void>;
    getAllByJid(jid: string, filter: GetChatMessagesFilter, pagination: PaginationParams, merge?: boolean): Promise<any[]>;
    getByJidById(jid: string, id: string, merge?: boolean): Promise<any>;
    updateByJidAndId(jid: string, id: string, update: any): Promise<boolean>;
    deleteByJidByIds(jid: string, ids: string[]): Promise<void>;
    deleteAllByJid(jid: string): Promise<void>;
}
