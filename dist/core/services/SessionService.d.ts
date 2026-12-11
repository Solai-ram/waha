import { IAppsService } from '@waha/apps/app_sdk/services/IAppsService';
import { SessionManager } from '@waha/core/abc/manager.abc';
import { WhatsappSession } from '@waha/core/abc/session.abc';
import { MeInfo, SessionCreateRequest, SessionDTO, SessionInfo, SessionLogoutRequest, SessionUpdateRequest } from '@waha/structures/sessions.dto';
export declare class SessionService {
    private readonly manager;
    private readonly appsService;
    constructor(manager: SessionManager, appsService: IAppsService);
    getSessions(all: boolean): Promise<SessionInfo[]>;
    expandSessionApps(sessions: SessionInfo[]): Promise<void>;
    getSession(name: string): Promise<SessionInfo>;
    getSessionMe(session: WhatsappSession): MeInfo | null;
    createSession(request: SessionCreateRequest): Promise<SessionDTO>;
    updateSession(name: string, request: SessionUpdateRequest): Promise<SessionDTO>;
    deleteSession(name: string): Promise<void>;
    startSession(name: string): Promise<SessionDTO>;
    stopSession(name: string): Promise<SessionDTO>;
    logoutSession(name: string, request?: SessionLogoutRequest): Promise<SessionDTO>;
    restartSession(name: string): Promise<SessionDTO>;
    isSessionRunning(name: string): boolean;
    upsertAndStartSession(name: string, config: any): Promise<SessionDTO>;
}
