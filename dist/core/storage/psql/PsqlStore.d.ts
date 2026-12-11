import { DataStore } from '@waha/core/abc/DataStore';
import { PsqlConnectionConfig } from '@waha/core/storage/psql/PsqlConnectionConfig';
import Knex from 'knex';
export declare class PsqlStore extends DataStore {
    private config;
    private namespace;
    private sessionNamespace;
    private main;
    knex: Knex.Knex;
    constructor(config: PsqlConnectionConfig, namespace: string, sessionNamespace: string);
    init(sessionName?: string): Promise<void>;
    private upsertDatabase;
    private databaseExists;
    private createDatabase;
    private removeDatabase;
    close(): Promise<any>;
    protected getMainDbName(): string;
    protected getSessionDbName(name: string): string;
    removeDbForSession(name: any): Promise<void>;
    getSessionDbURL(name: any): string;
    buildSessionKnex(name: string, suffix: string): Knex.Knex;
    getWAHADatabase(): Knex.Knex;
}
