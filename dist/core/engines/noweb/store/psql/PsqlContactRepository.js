"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsqlContactRepository = void 0;
const schemas_1 = require("../schemas");
const Paginator_1 = require("../../../../../utils/Paginator");
const NOWEBPsqlKVRepository_1 = require("./NOWEBPsqlKVRepository");
class ContactPaginator extends Paginator_1.KnexPaginator {
    constructor() {
        super(...arguments);
        this.indexes = ['id'];
    }
}
class PsqlContactRepository extends NOWEBPsqlKVRepository_1.NOWEBPsqlKVRepository {
    constructor() {
        super(...arguments);
        this.Paginator = ContactPaginator;
    }
    get schema() {
        return schemas_1.NowebContactSchema;
    }
}
exports.PsqlContactRepository = PsqlContactRepository;
//# sourceMappingURL=PsqlContactRepository.js.map