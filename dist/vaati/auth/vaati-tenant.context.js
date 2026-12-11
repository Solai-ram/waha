"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setVaatiContext = setVaatiContext;
exports.getVaatiContext = getVaatiContext;
exports.requireVaatiContext = requireVaatiContext;
const node_async_hooks_1 = require("node:async_hooks");
const tenantStorage = new node_async_hooks_1.AsyncLocalStorage();
function setVaatiContext(context, callback) {
    return tenantStorage.run(context, callback);
}
function getVaatiContext() {
    return tenantStorage.getStore();
}
function requireVaatiContext() {
    const ctx = getVaatiContext();
    if (!ctx) {
        throw new Error('No active VAATI tenant context found for the current operation');
    }
    return ctx;
}
//# sourceMappingURL=vaati-tenant.context.js.map