import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
import { VaatiWorkerCoordinator } from '@waha/vaati/workers/vaati-worker-coordinator.service';
export declare class VaatiWorkersController {
    private readonly coordinator;
    constructor(coordinator: VaatiWorkerCoordinator);
    listWorkers(auth: VaatiAuthContext): Promise<{
        activeWorkersCount: number;
        workers: {
            workerKey: string;
            running: boolean;
        }[];
        subscriptionsCount: number;
        subscriptions: import("../workers/consumer-handler.interface").ConsumerSubscription[];
    }>;
}
