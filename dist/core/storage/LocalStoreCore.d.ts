import Knex from 'knex';
import { LocalStore } from './LocalStore';
export declare class LocalStoreCore extends LocalStore {
    protected readonly baseDirectory: string;
    private readonly namespace;
    private readonly sessionNamespace;
    private knex;
    constructor(namespace: string, sessionNamespace: string);
    init(sessionName?: string): Promise<void>;
    getBaseDirectory(): string;
    getMainDirectory(): string;
    getEngineDirectory(): string;
    getSessionDirectory(name: string): string;
    getFilePath(session: string, file: string): string;
    protected getDirectoryPath(name: string): string;
    getWAHADatabase(): Knex.Knex;
    buildKnex(): Knex.Knex;
    close(): Promise<void>;
}
