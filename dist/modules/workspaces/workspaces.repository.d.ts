export declare const workspaceRepository: {
    findByUserId(userId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/Workspace.js").IWorkspace> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/Workspace.js").IWorkspace, {}, {}> & import("../../models/Workspace.js").IWorkspace & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/Workspace.js").IWorkspace, "find", {}>;
    createWithOwner(data: {
        name: string;
        ownerId: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../../models/Workspace.js").IWorkspace, {}, {}> & import("../../models/Workspace.js").IWorkspace & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
};
