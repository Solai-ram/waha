"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const schema_1 = require("../database/schema");
const api_key_repository_1 = require("./api-key.repository");
const audit_log_repository_1 = require("./audit-log.repository");
const binding_repository_1 = require("./binding.repository");
const dead_letter_repository_1 = require("./dead-letter.repository");
const exchange_repository_1 = require("./exchange.repository");
const message_repository_1 = require("./message.repository");
const queue_repository_1 = require("./queue.repository");
const tenant_repository_1 = require("./tenant.repository");
const vaati_types_1 = require("../types/vaati.types");
const knex_1 = require("knex");
describe('VAATI Repositories Test Suite', () => {
    let knex;
    let dbService;
    let tenantRepo;
    let apiKeyRepo;
    let exchangeRepo;
    let queueRepo;
    let bindingRepo;
    let messageRepo;
    let dlqRepo;
    let auditRepo;
    beforeAll(async () => {
        knex = (0, knex_1.default)({
            client: 'better-sqlite3',
            connection: {
                filename: ':memory:',
            },
            useNullAsDefault: true,
        });
        await (0, schema_1.createVaatiSchema)(knex);
        dbService = { knex: knex };
        tenantRepo = new tenant_repository_1.TenantRepository(dbService);
        apiKeyRepo = new api_key_repository_1.ApiKeyRepository(dbService);
        exchangeRepo = new exchange_repository_1.ExchangeRepository(dbService);
        queueRepo = new queue_repository_1.QueueRepository(dbService);
        bindingRepo = new binding_repository_1.BindingRepository(dbService);
        messageRepo = new message_repository_1.MessageRepository(dbService);
        dlqRepo = new dead_letter_repository_1.DeadLetterRepository(dbService);
        auditRepo = new audit_log_repository_1.AuditLogRepository(dbService);
    });
    afterAll(async () => {
        await knex.destroy();
    });
    describe('TenantRepository', () => {
        test('creates and retrieves tenant with default quotas', async () => {
            const tenant = await tenantRepo.create({
                id: 'hosp-001',
                name: 'Apollo Hospital Core',
                rateLimitPerMinute: 12000,
            });
            expect(tenant.id).toBe('hosp-001');
            expect(tenant.name).toBe('Apollo Hospital Core');
            expect(tenant.rateLimitPerMinute).toBe(12000);
            expect(tenant.status).toBe(vaati_types_1.VaatiTenantStatus.ACTIVE);
            const retrieved = await tenantRepo.findById('hosp-001');
            expect(retrieved === null || retrieved === void 0 ? void 0 : retrieved.id).toBe('hosp-001');
        });
        test('updates tenant status and quotas', async () => {
            await tenantRepo.updateStatus('hosp-001', vaati_types_1.VaatiTenantStatus.SUSPENDED);
            let t = await tenantRepo.findById('hosp-001');
            expect(t === null || t === void 0 ? void 0 : t.status).toBe(vaati_types_1.VaatiTenantStatus.SUSPENDED);
            await tenantRepo.updateStatus('hosp-001', vaati_types_1.VaatiTenantStatus.ACTIVE);
            await tenantRepo.updateQuotas('hosp-001', { rateLimitPerMinute: 20000, maxQueues: 150 });
            t = await tenantRepo.findById('hosp-001');
            expect(t === null || t === void 0 ? void 0 : t.rateLimitPerMinute).toBe(20000);
            expect(t === null || t === void 0 ? void 0 : t.maxQueues).toBe(150);
        });
    });
    describe('ApiKeyRepository', () => {
        test('creates API key and finds by raw key via SHA-256 hash', async () => {
            const rawSecret = 'vaati_sec_test_random_123456';
            const { apiKey } = await apiKeyRepo.create({
                id: 'key-test-1',
                tenantId: 'hosp-001',
                rawKey: rawSecret,
                role: vaati_types_1.VaatiRole.PUBLISHER,
                allowedExchanges: ['hospital.*'],
                allowedQueues: ['lab.*'],
            });
            expect(apiKey.id).toBe('key-test-1');
            expect(apiKey.role).toBe(vaati_types_1.VaatiRole.PUBLISHER);
            expect(apiKey.keyPrefix).toBe(rawSecret.slice(0, 8));
            const found = await apiKeyRepo.findByRawKey(rawSecret);
            expect(found).not.toBeNull();
            expect(found === null || found === void 0 ? void 0 : found.id).toBe('key-test-1');
            expect(found === null || found === void 0 ? void 0 : found.allowedExchanges).toEqual(['hospital.*']);
            const notFound = await apiKeyRepo.findByRawKey('wrong_key');
            expect(notFound).toBeNull();
        });
        test('revokes API key successfully', async () => {
            await apiKeyRepo.revoke('key-test-1');
            const found = await apiKeyRepo.findById('key-test-1');
            expect(found).toBeNull();
        });
    });
    describe('Exchange & Queue & Binding Repositories', () => {
        test('declares exchange, queue, and binds them with topic key', async () => {
            const exchange = await exchangeRepo.declare({
                id: 'ex-events',
                tenantId: 'hosp-001',
                name: 'hospital.events',
                type: vaati_types_1.VaatiExchangeType.TOPIC,
            });
            expect(exchange.name).toBe('hospital.events');
            expect(exchange.type).toBe(vaati_types_1.VaatiExchangeType.TOPIC);
            const queue = await queueRepo.declare({
                id: 'q-lis-orders',
                tenantId: 'hosp-001',
                name: 'lis.orders.queue',
                priority: true,
            });
            expect(queue.name).toBe('lis.orders.queue');
            expect(queue.state).toBe(vaati_types_1.VaatiQueueState.ACTIVE);
            const binding = await bindingRepo.bind({
                id: 'bind-1',
                tenantId: 'hosp-001',
                exchangeName: 'hospital.events',
                queueName: 'lis.orders.queue',
                bindingKey: 'lab.order.#',
            });
            expect(binding.bindingKey).toBe('lab.order.#');
            const bindings = await bindingRepo.findByExchange('hosp-001', 'hospital.events');
            expect(bindings.length).toBe(1);
            expect(bindings[0].queueName).toBe('lis.orders.queue');
        });
    });
    describe('MessageRepository (Transactional Outbox)', () => {
        test('persists message with idempotency key and updates status', async () => {
            const msg = await messageRepo.create({
                id: 'msg-001',
                tenantId: 'hosp-001',
                exchangeName: 'hospital.events',
                routingKey: 'lab.order.created',
                idempotencyKey: 'order_ref_101',
                payload: { orderId: 'ORD101', patient: 'PAT99' },
                priority: 5,
            });
            expect(msg.status).toBe(vaati_types_1.VaatiMessageStatus.PERSISTED);
            expect(msg.payload.orderId).toBe('ORD101');
            const foundByIdempotency = await messageRepo.findByIdempotencyKey('hosp-001', 'order_ref_101');
            expect(foundByIdempotency === null || foundByIdempotency === void 0 ? void 0 : foundByIdempotency.id).toBe('msg-001');
            const outbox = await messageRepo.findPendingOutbox();
            expect(outbox.some((m) => m.id === 'msg-001')).toBe(true);
            await messageRepo.updateStatus('hosp-001', 'msg-001', vaati_types_1.VaatiMessageStatus.ACKNOWLEDGED, {
                incrementAttempts: true,
            });
            const updated = await messageRepo.findById('hosp-001', 'msg-001');
            expect(updated === null || updated === void 0 ? void 0 : updated.status).toBe(vaati_types_1.VaatiMessageStatus.ACKNOWLEDGED);
            expect(updated === null || updated === void 0 ? void 0 : updated.attemptsMade).toBe(1);
        });
    });
    describe('DeadLetterRepository & AuditLogRepository', () => {
        test('records dead letter and marks as replayed', async () => {
            const dlq = await dlqRepo.create({
                id: 'dlq-001',
                tenantId: 'hosp-001',
                messageId: 'msg-001',
                originalQueue: 'lis.orders.queue',
                originalExchange: 'hospital.events',
                routingKey: 'lab.order.created',
                payload: { orderId: 'ORD101' },
                failureReason: 'Downstream HIS timeout (504 Gateway Timeout)',
                stackTrace: 'Error: timeout at HttpClient.post',
                redeliveryCount: 5,
                firstFailedAt: new Date(Date.now() - 3600000),
                lastFailedAt: new Date(),
            });
            expect(dlq.failureReason).toContain('Downstream HIS timeout');
            expect(dlq.replayed).toBe(false);
            const dlqList = await dlqRepo.findByTenant('hosp-001');
            expect(dlqList.total).toBe(1);
            await dlqRepo.markReplayed('hosp-001', 'dlq-001');
            const replayed = await dlqRepo.findById('hosp-001', 'dlq-001');
            expect(replayed === null || replayed === void 0 ? void 0 : replayed.replayed).toBe(true);
        });
        test('records and queries immutable audit logs', async () => {
            var _a;
            await auditRepo.log({
                tenantId: 'hosp-001',
                actorId: 'admin_usr',
                actorRole: vaati_types_1.VaatiRole.ADMIN,
                action: 'QUEUE_PURGED',
                resourceType: 'QUEUE',
                resourceId: 'lis.orders.queue',
                details: { purgedCount: 42 },
            });
            const logs = await auditRepo.findByTenant('hosp-001');
            expect(logs.length).toBeGreaterThan(0);
            expect(logs[0].action).toBe('QUEUE_PURGED');
            expect((_a = logs[0].details) === null || _a === void 0 ? void 0 : _a.purgedCount).toBe(42);
        });
    });
});
//# sourceMappingURL=repositories.test.js.map