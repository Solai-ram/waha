"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentVaatiAuth = exports.CurrentTenant = exports.VAATI_PUBLIC_KEY = exports.VAATI_ROLES_KEY = void 0;
exports.VaatiRoles = VaatiRoles;
exports.PublicVaatiRoute = PublicVaatiRoute;
const common_1 = require("@nestjs/common");
const vaati_tenant_context_1 = require("./vaati-tenant.context");
exports.VAATI_ROLES_KEY = 'vaati_roles';
exports.VAATI_PUBLIC_KEY = 'vaati_public_route';
function VaatiRoles(...roles) {
    return (0, common_1.SetMetadata)(exports.VAATI_ROLES_KEY, roles);
}
function PublicVaatiRoute() {
    return (0, common_1.SetMetadata)(exports.VAATI_PUBLIC_KEY, true);
}
exports.CurrentTenant = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const contextFromReq = request.vaatiContext;
    if (contextFromReq) {
        return contextFromReq.tenantId;
    }
    const store = (0, vaati_tenant_context_1.getVaatiContext)();
    return store === null || store === void 0 ? void 0 : store.tenantId;
});
exports.CurrentVaatiAuth = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const contextFromReq = request.vaatiContext;
    if (contextFromReq) {
        return contextFromReq;
    }
    return (0, vaati_tenant_context_1.getVaatiContext)();
});
//# sourceMappingURL=decorators.js.map