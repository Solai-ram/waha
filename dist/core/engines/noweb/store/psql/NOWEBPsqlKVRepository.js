"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NOWEBPsqlKVRepository = void 0;
exports.sanitizeJsonUnicode = sanitizeJsonUnicode;
const utils_1 = require("../../utils");
const PsqlKVRepository_1 = require("../../../../storage/psql/PsqlKVRepository");
const esm_1 = require("../../../../../vendor/esm");
const invalidCharsRegex = /\u0000/g;
function sanitizeJsonUnicode(str) {
    return str.replace(invalidCharsRegex, '');
}
class NOWEBPsqlKVRepository extends PsqlKVRepository_1.PsqlKVRepository {
    stringify(data) {
        let value = JSON.stringify(data, esm_1.default.b.BufferJSON.replacer);
        value = sanitizeJsonUnicode(value);
        return value;
    }
    parse(row) {
        return JSON.parse(row.data, esm_1.default.b.BufferJSON.reviver);
    }
    dump(entity) {
        const raw = (0, utils_1.convertProtobufToPlainObject)(entity);
        (0, utils_1.replaceLongsWithNumber)(raw);
        return super.dump(raw);
    }
}
exports.NOWEBPsqlKVRepository = NOWEBPsqlKVRepository;
//# sourceMappingURL=NOWEBPsqlKVRepository.js.map