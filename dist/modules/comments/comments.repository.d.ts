export declare const commentRepository: {
    countUnread(boardId: string, userId: string, since?: Date | null): import("mongoose").Query<number, import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "countDocuments", {}>;
    findByBoardId(boardId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Comment.js").IComment> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "find", {}>;
    create(data: {
        boardId: string;
        objectId: string;
        authorId: string;
        authorName: string;
        text: string;
        mentions: string[];
    }): Promise<import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    resolve(commentId: string, boardId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Comment.js").IComment> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Comment.js").IComment, {}, {}> & import("../../models/Comment.js").IComment & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Comment.js").IComment, "findOneAndUpdate", {}>;
};
