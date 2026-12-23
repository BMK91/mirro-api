import mongoose, { Document } from 'mongoose';
import { type Role } from '@mirro/shared';
export interface IWorkspaceMemberDoc extends Document {
    workspaceId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    role: Role;
    createdAt: Date;
}
export declare const WorkspaceMember: mongoose.Model<IWorkspaceMemberDoc, {}, {}, {}, mongoose.Document<unknown, {}, IWorkspaceMemberDoc, {}, {}> & IWorkspaceMemberDoc & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
