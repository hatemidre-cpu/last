export type Role = 'admin' | 'editor' | 'support' | 'analyst' | 'user' | 'reseller';
export declare const ROLES: Record<Role, string[]>;
export declare const hasPermission: (userRole: string, requiredPermission: string) => boolean;
//# sourceMappingURL=permissions.d.ts.map