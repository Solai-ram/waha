"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.matchTopic = matchTopic;
function matchTopic(pattern, routingKey) {
    if (pattern === '#' || pattern === '') {
        return true;
    }
    if (pattern === routingKey) {
        return true;
    }
    const patternTokens = pattern.split('.');
    const keyTokens = routingKey.split('.');
    const memo = new Map();
    function match(pIdx, kIdx) {
        const memoKey = `${pIdx}:${kIdx}`;
        if (memo.has(memoKey)) {
            return memo.get(memoKey);
        }
        if (pIdx === patternTokens.length && kIdx === keyTokens.length) {
            memo.set(memoKey, true);
            return true;
        }
        if (pIdx === patternTokens.length) {
            memo.set(memoKey, false);
            return false;
        }
        const pToken = patternTokens[pIdx];
        if (pToken === '#') {
            if (match(pIdx + 1, kIdx)) {
                memo.set(memoKey, true);
                return true;
            }
            if (kIdx < keyTokens.length && match(pIdx, kIdx + 1)) {
                memo.set(memoKey, true);
                return true;
            }
            memo.set(memoKey, false);
            return false;
        }
        if (kIdx < keyTokens.length && (pToken === '*' || pToken === keyTokens[kIdx])) {
            const result = match(pIdx + 1, kIdx + 1);
            memo.set(memoKey, result);
            return result;
        }
        memo.set(memoKey, false);
        return false;
    }
    return match(0, 0);
}
//# sourceMappingURL=topic-matcher.js.map