import mongoose, { Document } from 'mongoose';
export interface IBoardSnapshot extends Document {
    boardId: string;
    version: number;
    snapshot: Buffer;
    label?: string;
    createdAt: Date;
}
export declare const BoardSnapshot: mongoose.Model<IBoardSnapshot, {}, {}, {}, mongoose.Document<unknown, {}, IBoardSnapshot, {}, {}> & IBoardSnapshot & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
