import { DataStore } from '@waha/core/abc/DataStore';
import { LocalAuth } from '@waha/core/engines/webjs/LocalAuth';
import { LocalStore } from '@waha/core/storage/LocalStore';
import { RemoteAuth } from '@waha/core/engines/webjs/RemoteAuth';
import { PsqlStore } from '@waha/core/storage/psql/PsqlStore';
import { LoggerBuilder } from '@waha/utils/logging';
import { AuthStrategy } from 'whatsapp-web.js';
export declare class WebJSAuthFactory {
    buildAuth(store: DataStore, name: string, loggerBuilder: LoggerBuilder): Promise<AuthStrategy>;
    buildLocalAuth(store: LocalStore, name: string, loggerBuilder: LoggerBuilder): LocalAuth;
    buildPsql(store: PsqlStore, name: string, loggerBuilder: LoggerBuilder): Promise<RemoteAuth>;
    private buildMongoAuth;
    private getAvailableZipper;
}
