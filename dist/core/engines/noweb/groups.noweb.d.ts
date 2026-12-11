import type { GroupMetadata, WAMessage } from '@adiwajshing/baileys';
import { GroupMemberTag } from '@waha/core/engines/noweb/store/INowebGroupMemberTagsRepository';
import type { Contact } from '@adiwajshing/baileys/lib/Types/Contact';
import type { GroupParticipant as NOWEBGroupParticipant, ParticipantAction } from '@adiwajshing/baileys/lib/Types/GroupMetadata';
import { GroupInfo, GroupJoinRequest, GroupJoinRequestResult, GroupParticipant, GroupParticipantTag } from '@waha/structures/groups.dto';
import { GroupV2JoinEvent, GroupV2LeaveEvent, GroupV2ParticipantsJoinRequestEvent, GroupV2ParticipantsEvent, GroupV2UpdateEvent, GroupV2ParticipantsTagEvent } from '@waha/structures/groups.events.dto';
export declare function ToGroupInfo(group: Partial<GroupMetadata>): GroupInfo;
export declare function ToGroupV2JoinEvent(group: GroupMetadata): GroupV2JoinEvent;
export declare function ToGroupParticipant(participant: NOWEBGroupParticipant): GroupParticipant;
interface GroupParticipantUpdate {
    id: string;
    author: string;
    participants: Array<string | NOWEBGroupParticipant>;
    action: ParticipantAction;
}
export declare function getParticipantId(participant: string | NOWEBGroupParticipant): string | undefined;
export declare function getParticipantIds(participant: string | NOWEBGroupParticipant): string[];
export declare function participantsIncludeMe(me: Contact, participants: Array<string | NOWEBGroupParticipant>): boolean;
export declare function ToGroupV2Participants(update: GroupParticipantUpdate): GroupV2ParticipantsEvent;
export declare function ToGroupV2UpdateEvent(group: Partial<GroupMetadata>): GroupV2UpdateEvent;
interface MembershipApprovalRequestAttrs {
    jid?: string;
    phone_number?: string;
    request_method?: string;
    request_time?: string;
    t?: string;
}
export declare function ToGroupJoinRequest(attrs: MembershipApprovalRequestAttrs): GroupJoinRequest;
export declare function ToGroupJoinRequestResult(result: {
    status: string;
    jid: string | undefined;
}): GroupJoinRequestResult;
interface GroupJoinRequestUpdate {
    id: string;
    author: string;
    authorPn?: string;
    participant: string;
    participantPn?: string;
    action: string;
    method?: string;
}
export declare function ToGroupV2ParticipantsJoinRequestEvent(update: GroupJoinRequestUpdate): GroupV2ParticipantsJoinRequestEvent | null;
export declare function ToGroupV2LeaveEvent(me: Contact, update: GroupParticipantUpdate): GroupV2LeaveEvent | null;
export declare function ToGroupParticipantTag(tag: GroupMemberTag): GroupParticipantTag;
export declare function ToGroupV2ParticipantsTagEvent(message: WAMessage): GroupV2ParticipantsTagEvent;
export {};
