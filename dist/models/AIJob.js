import mongoose, { Schema } from 'mongoose';
const AIJobSchema = new Schema({
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['cluster', 'diagram', 'summary'],
        required: true,
    },
    status: {
        type: String,
        enum: ['queued', 'running', 'completed', 'failed'],
        default: 'queued',
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    prompt: { type: String },
    result: { type: Schema.Types.Mixed },
    error: { type: String },
}, { timestamps: true });
export const AIJob = mongoose.model('AIJob', AIJobSchema);
