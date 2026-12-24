export declare const notificationService: {
    notifyCommentCreated(input: {
        boardId: string;
        commentId: string;
        authorId: string;
        authorName: string;
        text: string;
        mentions?: string[];
    }): Promise<void>;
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
