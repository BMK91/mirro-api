export interface CreateNotificationInput {
    userId: string;
    boardId: string;
    commentId?: string;
    type: 'mention' | 'comment' | 'invite';
    message: string;
}
export declare const notificationRepository: {
    createMany(items: CreateNotificationInput[]): Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, import("../../models/Notification.js").INotification, {}, {}> & import("../../models/Notification.js").INotification & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, Omit<CreateNotificationInput, "_id">>[]>;
    markRead(notificationId: string, userId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Notification.js").INotification> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Notification.js").INotification, {}, {}> & import("../../models/Notification.js").INotification & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Notification.js").INotification, "findOneAndUpdate", {}>;
};
