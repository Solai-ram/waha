"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VaatiMessageStatus = exports.VaatiQueueState = exports.VaatiExchangeType = exports.VaatiTenantStatus = exports.VaatiRole = void 0;
var VaatiRole;
(function (VaatiRole) {
    VaatiRole["ADMIN"] = "ADMIN";
    VaatiRole["OPERATOR"] = "OPERATOR";
    VaatiRole["PUBLISHER"] = "PUBLISHER";
    VaatiRole["CONSUMER"] = "CONSUMER";
    VaatiRole["AUDITOR"] = "AUDITOR";
})(VaatiRole || (exports.VaatiRole = VaatiRole = {}));
var VaatiTenantStatus;
(function (VaatiTenantStatus) {
    VaatiTenantStatus["ACTIVE"] = "ACTIVE";
    VaatiTenantStatus["SUSPENDED"] = "SUSPENDED";
    VaatiTenantStatus["DECOMMISSIONED"] = "DECOMMISSIONED";
})(VaatiTenantStatus || (exports.VaatiTenantStatus = VaatiTenantStatus = {}));
var VaatiExchangeType;
(function (VaatiExchangeType) {
    VaatiExchangeType["DIRECT"] = "DIRECT";
    VaatiExchangeType["TOPIC"] = "TOPIC";
    VaatiExchangeType["FANOUT"] = "FANOUT";
    VaatiExchangeType["HEADERS"] = "HEADERS";
})(VaatiExchangeType || (exports.VaatiExchangeType = VaatiExchangeType = {}));
var VaatiQueueState;
(function (VaatiQueueState) {
    VaatiQueueState["ACTIVE"] = "ACTIVE";
    VaatiQueueState["PAUSED"] = "PAUSED";
    VaatiQueueState["DRAINING"] = "DRAINING";
    VaatiQueueState["BLOCKED"] = "BLOCKED";
    VaatiQueueState["ERROR"] = "ERROR";
    VaatiQueueState["DELETED"] = "DELETED";
})(VaatiQueueState || (exports.VaatiQueueState = VaatiQueueState = {}));
var VaatiMessageStatus;
(function (VaatiMessageStatus) {
    VaatiMessageStatus["PUBLISHED"] = "PUBLISHED";
    VaatiMessageStatus["VALIDATING"] = "VALIDATING";
    VaatiMessageStatus["PERSISTED"] = "PERSISTED";
    VaatiMessageStatus["ROUTED"] = "ROUTED";
    VaatiMessageStatus["READY"] = "READY";
    VaatiMessageStatus["DELIVERED_TO_CONSUMER"] = "DELIVERED_TO_CONSUMER";
    VaatiMessageStatus["PROCESSING"] = "PROCESSING";
    VaatiMessageStatus["ACKNOWLEDGED"] = "ACKNOWLEDGED";
    VaatiMessageStatus["RETRY_SCHEDULED"] = "RETRY_SCHEDULED";
    VaatiMessageStatus["REDELIVERED"] = "REDELIVERED";
    VaatiMessageStatus["DEAD_LETTERED"] = "DEAD_LETTERED";
    VaatiMessageStatus["EXPIRED"] = "EXPIRED";
    VaatiMessageStatus["CANCELLED"] = "CANCELLED";
    VaatiMessageStatus["FAILED"] = "FAILED";
})(VaatiMessageStatus || (exports.VaatiMessageStatus = VaatiMessageStatus = {}));
//# sourceMappingURL=vaati.types.js.map