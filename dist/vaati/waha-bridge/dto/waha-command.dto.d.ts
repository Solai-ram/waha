export declare class WahaSendCommandDto {
    session?: string;
    chatId: string;
    text?: string;
    linkPreview?: boolean;
    poll?: {
        name: string;
        options: string[];
        multipleAnswers?: boolean;
    };
    file?: {
        url?: string;
        filename?: string;
        mimetype?: string;
        caption?: string;
    };
    seen?: boolean;
}
