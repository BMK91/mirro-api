import mongoose, { Schema } from 'mongoose';
const NotificationSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
    commentId: { type: Schema.Types.ObjectId, ref: 'Comment' },
    type: {
        type: String,
        enum: ['mention', 'comment', 'invite'],
        required: true,
    },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
}, { timestamps: true });
export const Notification = mongoose.model('Notification', NotificationSchema);
