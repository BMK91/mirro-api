import mongoose, { Document } from 'mongoose';
export interface IAIJob extends Document {
    boardId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    type: 'cluster' | 'diagram' | 'summary';
    status: 'queued' | 'running' | 'completed' | 'failed';
    progress: number;
    prompt?: string;
    result?: Record<string, unknown>;
    error?: string;
    createdAt: Date;
}
export declare const AIJob: mongoose.Model<IAIJob, {}, {}, {}, mongoose.Document<unknown, {}, IAIJob, {}, {}> & IAIJob & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
