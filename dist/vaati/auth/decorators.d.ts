import { VaatiRole } from '@waha/vaati/types/vaati.types';
export declare const VAATI_ROLES_KEY = "vaati_roles";
export declare const VAATI_PUBLIC_KEY = "vaati_public_route";
export declare function VaatiRoles(...roles: VaatiRole[]): import("@nestjs/common").CustomDecorator<string>;
export declare function PublicVaatiRoute(): import("@nestjs/common").CustomDecorator<string>;
export declare const CurrentTenant: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const CurrentVaatiAuth: (...dataOrPipes: unknown[]) => ParameterDecorator;
