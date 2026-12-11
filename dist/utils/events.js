"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventWildUnmask = void 0;
class EventWildUnmask {
    constructor(events, all = null) {
        this.events = events;
        this.all = all;
        this.events = Object.values(events);
        this.all = all ? Object.values(all) : this.events;
    }
    unmask(events) {
        const rightEvents = [];
        const unknown = [];
        for (const event of events) {
            if (event === '*') {
                rightEvents.push(...this.all);
                continue;
            }
            if (event.includes('*')) {
                const prefix = event.split('*')[0];
                const matched = this.all.filter((known) => known.startsWith(prefix));
                if (matched.length === 0) {
                    unknown.push(event);
                    continue;
                }
                rightEvents.push(...matched);
                continue;
            }
            if (!this.events.includes(event)) {
                unknown.push(event);
                continue;
            }
            rightEvents.push(event);
        }
        return {
            events: [...new Set(rightEvents)],
            unknown: [...new Set(unknown)],
        };
    }
}
exports.EventWildUnmask = EventWildUnmask;
//# sourceMappingURL=events.js.map