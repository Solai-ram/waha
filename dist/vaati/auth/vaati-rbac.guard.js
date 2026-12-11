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
exports.VaatiRbacGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const decorators_1 = require("./decorators");
const vaati_types_1 = require("../types/vaati.types");
let VaatiRbacGuard = class VaatiRbacGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const isPublic = this.reflector.getAllAndOverride(decorators_1.VAATI_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) {
            return true;
        }
        const requiredRoles = this.reflector.getAllAndOverride(decorators_1.VAATI_ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const vaatiContext = request.vaatiContext;
        if (!vaatiContext) {
            throw new common_1.UnauthorizedException('VAATI context is required for role validation');
        }
        const actorRole = vaatiContext.actorRole;
        if (actorRole === vaati_types_1.VaatiRole.ADMIN) {
            return true;
        }
        if (actorRole === vaati_types_1.VaatiRole.OPERATOR) {
            if (requiredRoles.includes(vaati_types_1.VaatiRole.OPERATOR) ||
                requiredRoles.includes(vaati_types_1.VaatiRole.PUBLISHER) ||
                requiredRoles.includes(vaati_types_1.VaatiRole.CONSUMER) ||
                requiredRoles.includes(vaati_types_1.VaatiRole.AUDITOR)) {
                return true;
            }
        }
        if (requiredRoles.includes(actorRole)) {
            return true;
        }
        throw new common_1.ForbiddenException(`Role ${actorRole} does not satisfy required roles [${requiredRoles.join(', ')}]`);
    }
};
exports.VaatiRbacGuard = VaatiRbacGuard;
exports.VaatiRbacGuard = VaatiRbacGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector])
], VaatiRbacGuard);
//# sourceMappingURL=vaati-rbac.guard.js.map