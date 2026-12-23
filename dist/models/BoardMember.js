import mongoose, { Schema } from 'mongoose';
import { ROLES } from '@mirro/shared';
const BoardMemberSchema = new Schema({
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    role: {
        type: String,
        enum: ROLES,
        required: true,
    },
}, { timestamps: true });
BoardMemberSchema.index({ boardId: 1, userId: 1 }, { unique: true });
export const BoardMember = mongoose.model('BoardMember', BoardMemberSchema);
