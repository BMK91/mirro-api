import mongoose, { Document } from 'mongoose';
import { type Role } from '@mirro/shared';
export interface IBoardPermission {
    userId: mongoose.Types.ObjectId;
    role: Role;
}
export interface IBoard extends Document {
    workspaceId: mongoose.Types.ObjectId;
    title: string;
    ownerId: mongoose.Types.ObjectId;
    shareToken: string;
    shareRole: Role;
    permissions: IBoardPermission[];
    createdAt: Date;
}
export declare const Board: mongoose.Model<IBoard, {}, {}, {}, mongoose.Document<unknown, {}, IBoard, {}, {}> & IBoard & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
