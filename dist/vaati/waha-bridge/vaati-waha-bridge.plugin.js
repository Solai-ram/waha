"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiWahaBridgePlugin = void 0;
const session_plugin_1 = require("../../core/abc/session.plugin");
const enums_dto_1 = require("../../structures/enums.dto");
class VaatiWahaBridgePlugin extends session_plugin_1.SessionPlugin {
    constructor() {
        super(...arguments);
        this.eventsToBridge = [
            enums_dto_1.WAHAEvents.MESSAGE,
            enums_dto_1.WAHAEvents.MESSAGE_ACK,
            enums_dto_1.WAHAEvents.MESSAGE_REACTION,
            enums_dto_1.WAHAEvents.MESSAGE_REVOKED,
            enums_dto_1.WAHAEvents.SESSION_STATUS,
        ];
    }
    attach() {
        const sessionName = this.session.name;
        this.logger.info({ session: sessionName }, 'Attaching VAATI WhatsApp broker bridge to session');
        for (const event of this.eventsToBridge) {
            try {
                const obs$ = this.session.getEventObservable(event);
                if (obs$) {
                    obs$.subscribe((payload) => {
                        setImmediate(() => {
                            this.deps.bridgeService
                                .publishInboundEvent(sessionName, event, payload)
                                .catch((err) => {
                                this.logger.warn({ session: sessionName, event: event, err: err.message }, 'Failed to forward WhatsApp event to VAATI exchange');
                            });
                        });
                    });
                }
            }
            catch (err) {
                this.logger.warn({ event: event, err: err.message }, 'Failed to subscribe to event on session');
            }
        }
    }
}
exports.VaatiWahaBridgePlugin = VaatiWahaBridgePlugin;
//# sourceMappingURL=vaati-waha-bridge.plugin.js.map