import mongoose, { Document } from 'mongoose';
import { type Role } from '@mirro/shared';
export interface IShareLink extends Document {
    boardId: mongoose.Types.ObjectId;
    token: string;
    role: Role;
    expiresAt?: Date;
    createdBy: mongoose.Types.ObjectId;
    createdAt: Date;
}
export declare const ShareLink: mongoose.Model<IShareLink, {}, {}, {}, mongoose.Document<unknown, {}, IShareLink, {}, {}> & IShareLink & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
