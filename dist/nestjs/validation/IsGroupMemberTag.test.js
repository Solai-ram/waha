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
const class_validator_1 = require("class-validator");
const IsGroupMemberTag_1 = require("./IsGroupMemberTag");
describe('isGroupMemberTagValid', () => {
    it('accepts empty values as "remove the tag"', () => {
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('')).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)(null)).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)(undefined)).toBe(true);
    });
    it('accepts 2..30 characters', () => {
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Ma')).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Manager')).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('a'.repeat(30))).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Отдел продаж')).toBe(true);
    });
    it('rejects wrong length', () => {
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('M')).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('a'.repeat(31))).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('😀'.repeat(15))).toBe(true);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('😀'.repeat(16))).toBe(false);
    });
    it('rejects forbidden characters', () => {
        for (const char of ['·', '@', '#', '$', '%', '/', '~', '\\']) {
            expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)(`Man${char}ager`)).toBe(false);
        }
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Man\u0000ager')).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Man​ager')).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Man‮ager')).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)('Man﻿ager')).toBe(false);
    });
    it('rejects non-strings', () => {
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)(123)).toBe(false);
        expect((0, IsGroupMemberTag_1.isGroupMemberTagValid)({})).toBe(false);
    });
});
class TagDto {
}
__decorate([
    (0, IsGroupMemberTag_1.IsGroupMemberTag)(),
    __metadata("design:type", Object)
], TagDto.prototype, "tag", void 0);
describe('IsGroupMemberTag', () => {
    it('passes for a valid tag', async () => {
        const dto = new TagDto();
        dto.tag = 'Manager';
        expect(await (0, class_validator_1.validate)(dto)).toHaveLength(0);
    });
    it('fails for an invalid tag with a helpful message', async () => {
        const dto = new TagDto();
        dto.tag = 'Man@ger';
        const errors = await (0, class_validator_1.validate)(dto);
        expect(errors).toHaveLength(1);
        expect(errors[0].constraints.isGroupMemberTag).toContain('2-30 characters');
    });
});
//# sourceMappingURL=IsGroupMemberTag.test.js.map