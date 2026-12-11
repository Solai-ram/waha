"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionRuntimeInfoPlugin = void 0;
const session_hooks_1 = require("../../core/abc/session.hooks");
const session_plugin_hooks_1 = require("../../core/abc/session.plugin.hooks");
const session_plugin_1 = require("../../core/abc/session.plugin");
const sessions_dto_1 = require("../../structures/sessions.dto");
const lodash = require("lodash");
class SessionRuntimeInfoPlugin extends session_plugin_1.SessionPlugin {
    getSessionInfo(info) {
        return lodash.merge(info, {
            name: this.session.name,
            status: this.session.status,
            config: this.session.sessionConfig,
            me: this.session.getSessionMeInfo(),
            presence: this.session.presence,
            timestamps: {
                activity: null,
            },
        });
    }
}
exports.SessionRuntimeInfoPlugin = SessionRuntimeInfoPlugin;
__decorate([
    (0, session_plugin_hooks_1.PluginHook)((hooks) => hooks.session.info, { stage: session_hooks_1.Stage.FIRST }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sessions_dto_1.SessionInfo]),
    __metadata("design:returntype", sessions_dto_1.SessionInfo)
], SessionRuntimeInfoPlugin.prototype, "getSessionInfo", null);
//# sourceMappingURL=SessionRuntimeInfoPlugin.js.map