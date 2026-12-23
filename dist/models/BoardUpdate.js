import mongoose, { Schema } from 'mongoose';
const BoardUpdateSchema = new Schema({
    boardId: { type: String, required: true, index: true },
    seq: { type: Number, required: true },
    update: { type: Buffer, required: true },
}, { timestamps: true });
BoardUpdateSchema.index({ boardId: 1, seq: 1 });
export const BoardUpdate = mongoose.model('BoardUpdate', BoardUpdateSchema);
