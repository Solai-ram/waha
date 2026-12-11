"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const schema_1 = require("./schema");
const knex_1 = require("knex");
describe('VAATI Database Schema', () => {
    let knex;
    beforeAll(async () => {
        knex = (0, knex_1.default)({
            client: 'better-sqlite3',
            connection: {
                filename: ':memory:',
            },
            useNullAsDefault: true,
        });
        await (0, schema_1.createVaatiSchema)(knex);
    });
    afterAll(async () => {
        await knex.destroy();
    });
    test('creates all 8 required VAATI tables in schema', async () => {
        const requiredTables = [
            'vaati_tenants',
            'vaati_api_keys',
            'vaati_exchanges',
            'vaati_queues',
            'vaati_bindings',
            'vaati_messages',
            'vaati_dead_letters',
            'vaati_audit_logs',
        ];
        for (const table of requiredTables) {
            const exists = await knex.schema.hasTable(table);
            expect(exists).toBe(true);
        }
    });
    test('is idempotent when createVaatiSchema is invoked multiple times', async () => {
        await expect((0, schema_1.createVaatiSchema)(knex)).resolves.not.toThrow();
    });
});
//# sourceMappingURL=schema.test.js.map