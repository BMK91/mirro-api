import mongoose, { Document } from 'mongoose';
export interface IComment extends Document {
    boardId: mongoose.Types.ObjectId;
    objectId: string;
    authorId: mongoose.Types.ObjectId;
    authorName: string;
    text: string;
    mentions: mongoose.Types.ObjectId[];
    resolved: boolean;
    createdAt: Date;
}
export declare const Comment: mongoose.Model<IComment, {}, {}, {}, mongoose.Document<unknown, {}, IComment, {}, {}> & IComment & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
