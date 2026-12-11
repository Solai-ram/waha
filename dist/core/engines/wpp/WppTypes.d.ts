import { Whatsapp as WPPWhatsapp } from '@wppconnect-team/wppconnect';
import type { PoolMessageOptions, TextMessageOptions } from '@wppconnect/wa-js/dist/chat';
import type { EditMessageOptions } from '@wppconnect/wa-js/dist/chat/functions/editMessage';
import type { TextStatusOptions } from '@wppconnect/wa-js/dist/status/functions/sendTextStatus';
type LastParam<F extends (...args: any[]) => any> = Parameters<F> extends [
    ...any[],
    infer Last
] ? Last : never;
type WppEventData<Method extends (...args: any[]) => any> = LastParam<Method> extends (...args: any[]) => any ? Parameters<LastParam<Method>>[0] : never;
type WppTextMessageOptions = TextMessageOptions;
type WppMentionedList = WppTextMessageOptions extends {
    mentionedList?: infer Value;
} ? Value : string[];
export type WppPresenceEvent = WppEventData<WPPWhatsapp['onPresenceChanged']>;
export type WppParticipantEvent = WppEventData<WPPWhatsapp['onParticipantsChanged']>;
export declare enum WppParticipantAction {
    ADD = "add",
    JOIN = "join",
    REMOVE = "remove",
    LEAVE = "leave",
    LEAVER = "leaver",
    PROMOTE = "promote",
    DEMOTE = "demote"
}
export declare enum WppParticipantOperation {
    ADD = "add",
    REMOVE = "remove",
    PROMOTE = "promote",
    DEMOTE = "demote"
}
export type WppReactionEvent = WppEventData<WPPWhatsapp['onReactionMessage']>;
export type WppRevokedMessageEvent = WppEventData<WPPWhatsapp['onRevokedMessage']>;
export type WppPollResponseEvent = WppEventData<WPPWhatsapp['onPollResponse']>;
export type WppUpdateLabelEvent = WppEventData<WPPWhatsapp['onUpdateLabel']>;
export type WppIncomingCallEvent = WppEventData<WPPWhatsapp['onIncomingCall']>;
export type WppSendPollOptions = PoolMessageOptions;
export type WppSendTextOptions = WppTextMessageOptions;
export type WppSendTextStatusOptions = Omit<TextStatusOptions, 'backgroundColor'> & {
    backgroundColor?: string;
};
export type WppEditMessageOptions = EditMessageOptions & {
    mentions?: WppMentionedList;
};
export type WppMessageEditArgs = Parameters<LastParam<WPPWhatsapp['onMessageEdit']>>;
export {};
