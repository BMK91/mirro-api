export declare const commentService: {
    getUnreadCount(boardId: string, userId: string, sinceParam?: string): import("mongoose").Query<number, import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "countDocuments", {}>;
    listComments(boardId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Comment.js").IComment> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "find", {}>;
    createComment(input: {
        boardId: string;
        objectId: string;
        authorId: string;
        authorName: string;
        text: string;
        mentions?: string[];
    }): Promise<{
        _id: string;
        boardId: string;
        objectId: string;
        authorId: string;
        authorName: string;
        text: string;
        mentions: string[];
        resolved: boolean;
        createdAt: Date;
    }>;
    resolveComment(commentId: string, boardId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Comment.js").IComment> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "findOneAndUpdate", {}>;
};
