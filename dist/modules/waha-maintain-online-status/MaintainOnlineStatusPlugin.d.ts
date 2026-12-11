import { SessionPlugin } from '@waha/core/abc/session.plugin';
import { SessionInfo } from '@waha/structures/sessions.dto';
import { WASessionStatusBody } from '@waha/structures/webhooks.dto';
import { Observable } from 'rxjs';
export declare class MaintainOnlineStatusPluginConfig {
    duration: number;
}
export declare class MaintainOnlineStatusPlugin extends SessionPlugin<MaintainOnlineStatusPluginConfig> {
    private lastOnlineTimestamp?;
    private offlineTimeout?;
    attachActivityTimestamp(info: SessionInfo): SessionInfo;
    onSessionStatus(events$: Observable<WASessionStatusBody>): void;
    getLastOnlineTimestamp(): number | undefined;
    maintainPresenceOnline(): Promise<void>;
    protected cleanupPresenceTimeout(): void;
}
