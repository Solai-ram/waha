import { AuthStrategy, Client } from 'whatsapp-web.js';
export interface Zipper {
    compress(path: string, archivePath: string): Promise<void>;
    uncompress(archivePath: string, path: string): Promise<void>;
}
export declare class RemoteAuth implements AuthStrategy {
    private REQUIRED_DIRS;
    private INITIAL_DELAY_MS;
    private readonly clientId;
    private readonly dataPath;
    private readonly tempDir;
    private readonly store;
    private readonly logger;
    private client;
    private userDataDir;
    private sessionName;
    private backupSyncRunner;
    private zipper;
    constructor({ clientId, dataPath, store, backupSyncIntervalMs, logger, zipper }?: {
        clientId: string;
        dataPath: any;
        store: any;
        backupSyncIntervalMs: number;
        zipper: any;
        logger: any;
    });
    get compressedSessionPath(): string;
    setup(client: Client): void;
    afterBrowserInitialized(): Promise<void>;
    onAuthenticationNeeded(): Promise<{
        failed: boolean;
        restart: boolean;
        failureEventPayload: any;
    }>;
    getAuthEventPayload(): Promise<void>;
    beforeBrowserInitialized(): Promise<void>;
    private removeSingletonFiles;
    logout(): Promise<void>;
    destroy(): Promise<void>;
    disconnect(): Promise<void>;
    afterAuthReady(): Promise<void>;
    storeRemoteSession(): Promise<void>;
    extractRemoteSession(): Promise<void>;
    private deleteRemoteSession;
    private deleteLocalSession;
    compressSession(): Promise<void>;
    unCompressSession(): Promise<void>;
    deleteMetadata(): Promise<void>;
    private removePathSilently;
}
