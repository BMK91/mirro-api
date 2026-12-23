export declare const workspaceService: {
    listForUser(userId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Workspace.js").IWorkspace> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Workspace.js").IWorkspace, {}, {}> & import("../../models/Workspace.js").IWorkspace & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Workspace.js").IWorkspace, "find", {}>;
    createWorkspace(userId: string, name: string): Promise<import("mongoose").Document<unknown, {}, import("../../models/Workspace.js").IWorkspace, {}, {}> & import("../../models/Workspace.js").IWorkspace & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    listBoards(workspaceId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Board.js").IBoard> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Board.js").IBoard, "find", {}>;
    createBoard(workspaceId: string, userId: string, title: string): Promise<import("mongoose").Document<unknown, {}, import("../../models/Board.js").IBoard, {}, {}> & import("../../models/Board.js").IBoard & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
};
