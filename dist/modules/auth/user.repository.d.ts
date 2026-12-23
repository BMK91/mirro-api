export declare const userRepository: {
    findByEmail(email: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/User.js").IUser, "findOne", {}>;
    findByEmailLean(email: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/User.js").IUser> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/User.js").IUser, "findOne", {}>;
    findByIdPublic(userId: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/User.js").IUser> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/User.js").IUser, "findOne", {}>;
    findManyByIds(userIds: unknown[]): import("mongoose").Query<(import("mongoose").FlattenMaps<import("../../models/User.js").IUser> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, {}, import("../../models/User.js").IUser, "find", {}>;
    create(data: {
        email: string;
        passwordHash: string;
        name: string;
        avatarColor: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("../../models/User.js").IUser, {}, {}> & import("../../models/User.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
};
