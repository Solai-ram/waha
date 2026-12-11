import { VaatiDatabaseService } from '@waha/vaati/database/vaati.database';
import { VaatiExchange, VaatiExchangeType } from '@waha/vaati/types/vaati.types';
export declare class ExchangeRepository {
    private readonly db;
    constructor(db: VaatiDatabaseService);
    findByName(tenantId: string, name: string): Promise<VaatiExchange | null>;
    findByTenant(tenantId: string): Promise<VaatiExchange[]>;
    declare(data: {
        id: string;
        tenantId: string;
        name: string;
        type: VaatiExchangeType;
        durable?: boolean;
        autoDelete?: boolean;
    }): Promise<VaatiExchange>;
    delete(tenantId: string, name: string): Promise<boolean>;
    private mapRow;
}
