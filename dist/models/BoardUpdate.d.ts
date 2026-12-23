import mongoose, { Document } from 'mongoose';
export interface IBoardUpdate extends Document {
    boardId: string;
    seq: number;
    update: Buffer;
    createdAt: Date;
}
export declare const BoardUpdate: mongoose.Model<IBoardUpdate, {}, {}, {}, mongoose.Document<unknown, {}, IBoardUpdate, {}, {}> & IBoardUpdate & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
