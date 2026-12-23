import mongoose, { Document } from 'mongoose';
import { type Role } from '@mirro/shared';
export interface IWorkspaceMember {
    userId: mongoose.Types.ObjectId;
    role: Role;
}
export interface IWorkspace extends Document {
    name: string;
    ownerId: mongoose.Types.ObjectId;
    members: IWorkspaceMember[];
    createdAt: Date;
}
export declare const Workspace: mongoose.Model<IWorkspace, {}, {}, {}, mongoose.Document<unknown, {}, IWorkspace, {}, {}> & IWorkspace & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
