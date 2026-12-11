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
exports.HttpPathsModule = void 0;
exports.HttpPathsRegistration = HttpPathsRegistration;
const common_1 = require("@nestjs/common");
const HttpPathsService_1 = require("./HttpPathsService");
let HttpPathsModule = class HttpPathsModule {
};
exports.HttpPathsModule = HttpPathsModule;
exports.HttpPathsModule = HttpPathsModule = __decorate([
    (0, common_1.Module)({
        providers: [HttpPathsService_1.HttpPathsService],
        exports: [HttpPathsService_1.HttpPathsService],
    })
], HttpPathsModule);
function HttpPathsRegistration(...contributions) {
    let HttpPathsRegistrationModule = class HttpPathsRegistrationModule {
        constructor(httpPaths) {
            httpPaths.register(...contributions);
        }
    };
    HttpPathsRegistrationModule = __decorate([
        (0, common_1.Module)({
            imports: [HttpPathsModule],
        }),
        __param(0, (0, common_1.Inject)(HttpPathsService_1.HttpPathsService)),
        __metadata("design:paramtypes", [HttpPathsService_1.HttpPathsService])
    ], HttpPathsRegistrationModule);
    return HttpPathsRegistrationModule;
}
//# sourceMappingURL=http.paths.module.js.map