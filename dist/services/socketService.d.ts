import { Server as SocketIOServer } from 'socket.io';
import { Server as HttpServer } from 'http';
export declare const initSocket: (httpServer: HttpServer) => SocketIOServer<import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, any>;
export declare const getIO: () => SocketIOServer<import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, any>;
export declare const notifyUser: (userId: string, notification: any) => void;
export declare const notifyAdmins: (event: string, data: any) => void;
export declare const notifyChannel: (channelId: string, event: string, data: any) => void;
export declare const broadcastUpdate: (event: string, data: any) => void;
//# sourceMappingURL=socketService.d.ts.map