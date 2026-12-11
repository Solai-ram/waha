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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiWorkersController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../auth/decorators");
const vaati_api_key_guard_1 = require("../auth/vaati-api-key.guard");
const vaati_rbac_guard_1 = require("../auth/vaati-rbac.guard");
const vaati_types_1 = require("../types/vaati.types");
const vaati_worker_coordinator_service_1 = require("../workers/vaati-worker-coordinator.service");
let VaatiWorkersController = class VaatiWorkersController {
    constructor(coordinator) {
        this.coordinator = coordinator;
    }
    async listWorkers(auth) {
        const active = this.coordinator.getActiveWorkers();
        const subs = this.coordinator.getSubscriptions(auth.actorRole === vaati_types_1.VaatiRole.ADMIN ? undefined : auth.tenantId);
        return {
            activeWorkersCount: active.length,
            workers: active,
            subscriptionsCount: subs.length,
            subscriptions: subs,
        };
    }
};
exports.VaatiWorkersController = VaatiWorkersController;
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.VaatiRoles)(vaati_types_1.VaatiRole.ADMIN, vaati_types_1.VaatiRole.OPERATOR),
    (0, swagger_1.ApiOperation)({ summary: 'List active worker processes and queue allocations' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentVaatiAuth)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], VaatiWorkersController.prototype, "listWorkers", null);
exports.VaatiWorkersController = VaatiWorkersController = __decorate([
    (0, swagger_1.ApiTags)('VAATI Worker Fleet & Topology'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiHeader)({ name: 'x-vaati-api-key', required: false, description: 'VAATI API Key' }),
    (0, common_1.Controller)('api/v1/workers'),
    (0, common_1.UseGuards)(vaati_api_key_guard_1.VaatiApiKeyGuard, vaati_rbac_guard_1.VaatiRbacGuard),
    __metadata("design:paramtypes", [vaati_worker_coordinator_service_1.VaatiWorkerCoordinator])
], VaatiWorkersController);
//# sourceMappingURL=vaati.workers.controller.js.map