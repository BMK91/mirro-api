import type { Role } from '@mirro/shared';
export declare const boardRepository: {
    findByUserId(userId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "find", {}>;
    findByWorkspaceId(workspaceId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "find", {}>;
    findById(boardId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "findOne", {}>;
    findByIdLean(boardId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "findOne", {}>;
    createWithOwner(data: {
        workspaceId: string;
        title: string;
        ownerId: string;
        shareToken: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateTitle(boardId: string, title: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "findOneAndUpdate", {}>;
    updateShareRole(boardId: string, shareRole: Role): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "findOneAndUpdate", {}>;
    upsertMember(boardId: string, userId: string, role: Role): Promise<void>;
    removeMember(boardId: string, userId: string): Promise<void>;
    createInviteNotification(data: {
        userId: string;
        boardId: string;
        message: string;
    }): Promise<void>;
    deleteWithRelations(boardId: string): Promise<boolean>;
};
