import mongoose, { Schema } from 'mongoose';
import { ROLES, Role as RoleEnum } from '@mirro/shared';
const ShareLinkSchema = new Schema({
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true, index: true },
    token: { type: String, required: true, unique: true, index: true },
    role: {
        type: String,
        enum: ROLES,
        default: RoleEnum.VIEWER,
    },
    expiresAt: { type: Date },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });
export const ShareLink = mongoose.model('ShareLink', ShareLinkSchema);
