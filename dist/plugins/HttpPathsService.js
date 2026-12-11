"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpPathsService = void 0;
const common_1 = require("@nestjs/common");
let HttpPathsService = class HttpPathsService {
    constructor() {
        this.contributions = [];
    }
    register(...contributions) {
        this.contributions.push(...contributions);
    }
    isAccessLogIgnored(url) {
        return this.contributions.some((contribution) => {
            var _a;
            return ((_a = contribution.include) === null || _a === void 0 ? void 0 : _a.accessLog) === false &&
                url.startsWith(contribution.prefix);
        });
    }
    globalAuthExcludePrefixes() {
        return this.contributions
            .filter((contribution) => { var _a; return ((_a = contribution.include) === null || _a === void 0 ? void 0 : _a.authBasic) === false; })
            .map((contribution) => contribution.prefix);
    }
    isHttpMetricsIgnored(pathname) {
        return this.contributions.some((contribution) => {
            var _a;
            return ((_a = contribution.include) === null || _a === void 0 ? void 0 : _a.metrics) === false &&
                pathname.startsWith(contribution.prefix);
        });
    }
    apiKeyRoutes() {
        return this.contributions
            .filter((contribution) => { var _a; return ((_a = contribution.include) === null || _a === void 0 ? void 0 : _a.authApiKey) === true; })
            .map((contribution) => contribution.prefix);
    }
};
exports.HttpPathsService = HttpPathsService;
exports.HttpPathsService = HttpPathsService = __decorate([
    (0, common_1.Injectable)()
], HttpPathsService);
//# sourceMappingURL=HttpPathsService.js.map