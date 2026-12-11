export declare enum QRCodeFormat {
    IMAGE = "image",
    RAW = "raw"
}
export declare class QRCodeQuery {
    format: QRCodeFormat;
}
export declare class QRCodeValue {
    value: string;
}
export declare class RequestCodeRequest {
    phoneNumber: string;
    method: string;
    localeLanguage: string;
    localeCountry: string;
}
export declare class PairingCodeResponse {
    code: string;
}
export declare class PasskeyAssertionResponseData {
    clientDataJSON: string;
    authenticatorData: string;
    signature: string;
    userHandle?: string;
}
export declare class PasskeyAssertionRequest {
    id: string;
    rawId: string;
    type: string;
    response: PasskeyAssertionResponseData;
}
export declare class PasskeyAllowedCredential {
    id: string;
    type: string;
    transports?: string[];
}
export declare class PasskeyChallenge {
    challenge: string;
    timeout: number;
    rpId: string;
    allowCredentials: PasskeyAllowedCredential[];
    userVerification: string;
    extensions?: Record<string, any>;
}
export declare class PasskeyConfirmationResponse {
    code: string;
}
