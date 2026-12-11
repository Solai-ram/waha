import { PublishMessageDto } from '@waha/vaati/broker/publisher/publisher.dto';
import { VaatiPublisherService } from '@waha/vaati/broker/publisher/vaati-publisher.service';
import { MessageRepository } from '@waha/vaati/repositories/message.repository';
import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare class VaatiMessagesController {
    private readonly publisherService;
    private readonly messageRepo;
    constructor(publisherService: VaatiPublisherService, messageRepo: MessageRepository);
    publish(dto: PublishMessageDto, auth: VaatiAuthContext): Promise<import("@waha/vaati/broker/publisher/vaati-publisher.service").PublishResult>;
    getMessage(id: string, auth: VaatiAuthContext): Promise<import("@waha/vaati/types/vaati.types").VaatiMessage>;
}
