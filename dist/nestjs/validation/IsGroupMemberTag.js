"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GROUP_MEMBER_TAG_MAX_LENGTH = exports.GROUP_MEMBER_TAG_MIN_LENGTH = void 0;
exports.isGroupMemberTagValid = isGroupMemberTagValid;
exports.IsGroupMemberTag = IsGroupMemberTag;
const class_validator_1 = require("class-validator");
const FORBIDDEN_CHARS = /[·@#$%/~\\\p{Cc}​-‏‪-‮⁠-⁤﻿]/u;
exports.GROUP_MEMBER_TAG_MIN_LENGTH = 2;
exports.GROUP_MEMBER_TAG_MAX_LENGTH = 30;
function isGroupMemberTagValid(value) {
    if (value === null || value === undefined || value === '') {
        return true;
    }
    if (typeof value !== 'string') {
        return false;
    }
    if (value.length < exports.GROUP_MEMBER_TAG_MIN_LENGTH ||
        value.length > exports.GROUP_MEMBER_TAG_MAX_LENGTH) {
        return false;
    }
    return !FORBIDDEN_CHARS.test(value);
}
function IsGroupMemberTag(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isGroupMemberTag',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value) {
                    return isGroupMemberTagValid(value);
                },
                defaultMessage() {
                    return (`must be ${exports.GROUP_MEMBER_TAG_MIN_LENGTH}-${exports.GROUP_MEMBER_TAG_MAX_LENGTH} characters ` +
                        'without · @ # $ % / ~ \\ or control characters, or empty to remove the tag.');
                },
            },
        });
    };
}
//# sourceMappingURL=IsGroupMemberTag.js.map