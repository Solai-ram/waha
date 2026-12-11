import { SessionPlugin } from '@waha/core/abc/session.plugin';
export interface VaatiBridgePluginDeps {
    bridgeService: {
        publishInboundEvent(session: string, event: string, payload: any): Promise<any>;
    };
}
export declare class VaatiWahaBridgePlugin extends SessionPlugin<null, VaatiBridgePluginDeps> {
    private readonly eventsToBridge;
    attach(): void;
}
