import mongoose, { Schema } from 'mongoose';
const BoardSnapshotSchema = new Schema({
    boardId: { type: String, required: true, index: true },
    version: { type: Number, required: true },
    snapshot: { type: Buffer, required: true },
    label: { type: String },
}, { timestamps: true });
BoardSnapshotSchema.index({ boardId: 1, version: -1 });
export const BoardSnapshot = mongoose.model('BoardSnapshot', BoardSnapshotSchema);
