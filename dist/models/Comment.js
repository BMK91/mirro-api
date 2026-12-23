import mongoose, { Schema } from 'mongoose';
const CommentSchema = new Schema({
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true, index: true },
    objectId: { type: String, required: true, index: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    text: { type: String, required: true },
    mentions: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    resolved: { type: Boolean, default: false },
}, { timestamps: true });
export const Comment = mongoose.model('Comment', CommentSchema);
