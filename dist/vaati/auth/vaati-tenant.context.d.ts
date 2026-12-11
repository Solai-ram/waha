import { VaatiAuthContext } from '@waha/vaati/types/vaati.types';
export declare function setVaatiContext<T>(context: VaatiAuthContext, callback: () => T): T;
export declare function getVaatiContext(): VaatiAuthContext | undefined;
export declare function requireVaatiContext(): VaatiAuthContext;
