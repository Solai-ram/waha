import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiBinding } from '@waha/vaati/types/vaati.types';
export declare class BindingRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findByExchange(tenantId: string, exchangeName: string): Promise<VaatiBinding[]>;
    findByQueue(tenantId: string, queueName: string): Promise<VaatiBinding[]>;
    bind(data: {
        id: string;
        tenantId: string;
        exchangeName: string;
        queueName: string;
        bindingKey?: string;
        headerRules?: Record<string, any> | null;
    }): Promise<VaatiBinding>;
    unbind(tenantId: string, exchangeName: string, queueName: string, bindingKey?: string): Promise<boolean>;
    private mapRow;
}
