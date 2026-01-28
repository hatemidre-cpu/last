export declare const createActivityLog: (data: {
    type: string;
    action: string;
    description: string;
    userId?: string;
    metadata?: any;
}) => Promise<{
    id: string;
    createdAt: Date;
    userId: string | null;
    type: string;
    action: string;
    description: string;
    metadata: import("@prisma/client/runtime/library").JsonValue | null;
} | undefined>;
//# sourceMappingURL=activity.d.ts.map