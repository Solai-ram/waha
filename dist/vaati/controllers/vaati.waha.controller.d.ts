import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
import { WahaSendCommandDto } from '@waha/vaati/waha-bridge/dto/waha-command.dto';
import { VaatiWahaBridgeService } from '@waha/vaati/waha-bridge/vaati-waha-bridge.service';
export declare class VaatiWahaController {
    private readonly bridgeService;
    constructor(bridgeService: VaatiWahaBridgeService);
    send(dto: WahaSendCommandDto, auth: VaatiAuthContext): Promise<any>;
    getStatus(): Promise<{
        inboundEventsForwarded: number;
        outboundCommandsProcessed: number;
        topology: {
            eventsExchange: string;
            commandsExchange: string;
            outboundQueue: string;
        };
    }>;
}
