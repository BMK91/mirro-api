import mongoose, { Document } from 'mongoose';
import { type Role } from '@mirro/shared';
export interface IBoardMemberDoc extends Document {
    boardId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    role: Role;
    createdAt: Date;
}
export declare const BoardMember: mongoose.Model<IBoardMemberDoc, {}, {}, {}, mongoose.Document<unknown, {}, IBoardMemberDoc, {}, {}> & IBoardMemberDoc & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
