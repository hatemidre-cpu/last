declare const router: import("express-serve-static-core").Router;
export declare const createNotification: (data: {
    type: string;
    title: string;
    message: string;
    userId?: string;
    actionUrl?: string;
    metadata?: any;
}) => Promise<{
    id: string;
    createdAt: Date;
    userId: string | null;
    type: string;
    metadata: import("@prisma/client/runtime/library.js").JsonValue | null;
    title: string;
    message: string;
    read: boolean;
    actionUrl: string | null;
} | undefined>;
export default router;
//# sourceMappingURL=admin.d.ts.map