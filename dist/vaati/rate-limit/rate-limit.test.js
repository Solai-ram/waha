"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vaati_rate_limit_service_1 = require("./vaati-rate-limit.service");
describe('VaatiRateLimitService', () => {
    let config;
    let logger;
    let rateLimitService;
    beforeEach(() => {
        config = {
            rateLimitPerMinute: 5,
        };
        logger = {
            warn: jest.fn(),
            info: jest.fn(),
        };
        rateLimitService = new vaati_rate_limit_service_1.VaatiRateLimitService(config, logger);
    });
    test('allows requests within tenant rate limit', async () => {
        for (let i = 0; i < 5; i++) {
            const res = await rateLimitService.checkRateLimit('tenant-alpha', 5);
            expect(res.allowed).toBe(true);
            expect(res.remaining).toBe(5 - (i + 1));
        }
    });
    test('blocks requests exceeding tenant rate limit', async () => {
        for (let i = 0; i < 5; i++) {
            await rateLimitService.checkRateLimit('tenant-beta', 5);
        }
        const overflow = await rateLimitService.checkRateLimit('tenant-beta', 5);
        expect(overflow.allowed).toBe(false);
        expect(overflow.remaining).toBe(0);
        expect(overflow.resetMs).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=rate-limit.test.js.map