import { proto } from '@adiwajshing/baileys';
export declare function jidToNonAD(jid: string): string;
export declare function getOrigSenderJidForMsgSecret(editMessageInfo: {
    Chat?: string;
    Sender?: string;
}, targetMessageKey: {
    fromMe?: boolean;
    FromMe?: boolean;
    remoteJID?: string;
    RemoteJID?: string;
    participant?: string;
    Participant?: string;
}): string;
export declare function generateMsgSecretKeyForMessageEdit(origMsgId: string, origSenderJid: string, modificationSenderJid: string, origMsgSecret: Uint8Array): Buffer;
export declare function decryptSecretEncryptedMessageEditProto(params: {
    encPayload: Uint8Array;
    encIv: Uint8Array;
    origMsgId: string;
    origSenderJid: string;
    modificationSenderJid: string;
    origMsgSecret: Uint8Array;
}): proto.Message;
