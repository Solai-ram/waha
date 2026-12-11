import Knex from 'knex';
import { Logger } from 'pino';
export interface FileData {
    fullpath: string;
    content: Buffer;
    created_at: number;
    metadata: any;
}
export declare class PsqlFileRepository {
    private knex;
    private logger;
    get tableName(): string;
    constructor(knex: Knex.Knex, logger: Logger);
    protected table(): Knex.Knex.QueryBuilder<any, {
        _base: any;
        _hasSelection: false;
        _keys: never;
        _aliases: {};
        _single: false;
        _intersectProps: {};
        _unionProps: never;
    }[]>;
    saveFromFile(fullpath: string, inputPath: string, metadata?: any): Promise<void>;
    save(fullpath: string, content: Buffer, metadata?: any): Promise<void>;
    exists(fullpath: string): Promise<boolean>;
    delete(fullpath: string): Promise<void>;
    fetchToFile(fullpath: string, outputPath: string): Promise<boolean>;
    fetch(fullpath: string): Promise<FileData | null>;
    init(): Promise<void>;
    protected touch(fullpath: string): Promise<void>;
    protected migrations(): string[];
}
