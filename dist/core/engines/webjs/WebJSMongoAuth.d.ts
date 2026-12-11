import { Logger } from 'pino';
import { Store } from 'whatsapp-web.js';
import { MongoStore } from '../../storage/mongo/MongoStore';
declare class WebJSMongoAuth implements Store {
    #private;
    private store;
    private logger;
    private sessionName;
    private db;
    private bucket;
    constructor(sessionName: string, store: MongoStore, logger: Logger);
    sessionExists(options: any): Promise<boolean>;
    save(options: any): Promise<void>;
    extract(options: any): Promise<void>;
    delete(options: any): Promise<void>;
    private getSessionName;
    private checkSessionName;
    private getBucketName;
    private getFilesCollectionName;
    private getAuthFileName;
}
export { WebJSMongoAuth };
