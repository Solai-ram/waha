"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const vaati_publisher_service_1 = require("./vaati-publisher.service");
const vaati_types_1 = require("../../types/vaati.types");
describe('VaatiPublisherService', () => {
    let publisher;
    let mockMessageRepo;
    let mockTenantRepo;
    let mockRouterService;
    let mockQueueService;
    let mockRateLimitService;
    let mockMetricsService;
    let mockLogger;
    const authContext = {
        tenantId: 'tenant-100',
        actorId: 'usr-1',
        actorRole: vaati_types_1.VaatiRole.PUBLISHER,
        apiKeyId: 'key-1',
        allowedExchanges: ['*'],
        allowedQueues: ['*'],
    };
    beforeEach(() => {
        mockMessageRepo = {
            findByIdempotencyKey: jest.fn(),
            create: jest.fn(),
            updateStatus: jest.fn(),
        };
        mockTenantRepo = {
            findById: jest.fn().mockResolvedValue({
                id: 'tenant-100',
                status: vaati_types_1.VaatiTenantStatus.ACTIVE,
                rateLimitPerMinute: 6000,
            }),
        };
        mockRouterService = {
            routeMessage: jest.fn(),
        };
        mockQueueService = {
            enqueueMessage: jest.fn().mockResolvedValue({ enqueued: true, jobId: 'msg-1' }),
        };
        mockRateLimitService = {
            checkRateLimit: jest.fn().mockResolvedValue({ allowed: true }),
        };
        mockMetricsService = {
            recordPublished: jest.fn(),
            recordRouted: jest.fn(),
        };
        mockLogger = {
            info: jest.fn(),
            warn: jest.fn(),
            error: jest.fn(),
        };
        publisher = new vaati_publisher_service_1.VaatiPublisherService(mockMessageRepo, mockTenantRepo, mockRouterService, mockQueueService, mockRateLimitService, mockMetricsService, mockLogger);
    });
    test('successfully publishes message, persists outbox, and routes to bound queues', async () => {
        mockRouterService.routeMessage.mockResolvedValueOnce(['lis.orders.queue', 'audit.stream']);
        const res = await publisher.publish({
            exchange: 'hospital.events',
            routingKey: 'lab.order.ready',
            payload: { orderId: 'ORD-999', patient: 'P-123' },
            options: { priority: 7, maxAttempts: 3 },
        }, authContext);
        expect(res.success).toBe(true);
        expect(res.status).toBe(vaati_types_1.VaatiMessageStatus.ROUTED);
        expect(res.routedQueues).toEqual(['lis.orders.queue', 'audit.stream']);
        expect(mockMessageRepo.create).toHaveBeenCalledWith(expect.objectContaining({
            exchangeName: 'hospital.events',
            routingKey: 'lab.order.ready',
            priority: 7,
            status: vaati_types_1.VaatiMessageStatus.PERSISTED,
        }));
        expect(mockQueueService.enqueueMessage).toHaveBeenCalledTimes(2);
        expect(mockMetricsService.recordPublished).toHaveBeenCalledWith('tenant-100', 'hospital.events', 'PERSISTED');
        expect(mockMetricsService.recordRouted).toHaveBeenCalledTimes(2);
        expect(mockMessageRepo.updateStatus).toHaveBeenCalledWith('tenant-100', res.messageId, vaati_types_1.VaatiMessageStatus.ROUTED);
    });
    test('detects idempotency key and returns existing record without duplicate enqueue', async () => {
        mockMessageRepo.findByIdempotencyKey.mockResolvedValueOnce({
            id: 'existing-msg-id',
            status: vaati_types_1.VaatiMessageStatus.ROUTED,
            createdAt: new Date('2026-11-23T10:00:00.000Z'),
        });
        const res = await publisher.publish({
            exchange: 'hospital.events',
            routingKey: 'lab.order.ready',
            idempotencyKey: 'idemp-lab-ord-999',
            payload: { orderId: 'ORD-999' },
        }, authContext);
        expect(res.duplicate).toBe(true);
        expect(res.messageId).toBe('existing-msg-id');
        expect(mockMessageRepo.create).not.toHaveBeenCalled();
        expect(mockQueueService.enqueueMessage).not.toHaveBeenCalled();
    });
    test('throws UnprocessableEntityException when mandatory message cannot be routed', async () => {
        mockRouterService.routeMessage.mockResolvedValueOnce([]);
        await expect(publisher.publish({
            exchange: 'hospital.events',
            routingKey: 'unroutable.orphan.key',
            payload: { test: true },
            options: { mandatory: true },
        }, authContext)).rejects.toThrow(common_1.UnprocessableEntityException);
        expect(mockMessageRepo.updateStatus).toHaveBeenCalledWith('tenant-100', expect.any(String), vaati_types_1.VaatiMessageStatus.FAILED, expect.objectContaining({ errorSummary: expect.stringContaining('Mandatory') }));
    });
});
//# sourceMappingURL=publisher.test.js.map