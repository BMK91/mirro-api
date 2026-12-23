import mongoose, { Schema } from 'mongoose';
import { ROLES, Role as RoleEnum } from '@mirro/shared';
const BoardSchema = new Schema({
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    title: { type: String, required: true, trim: true, default: 'Untitled Board' },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    shareToken: { type: String, required: true, unique: true },
    shareRole: {
        type: String,
        enum: ROLES,
        default: RoleEnum.VIEWER,
    },
    permissions: [
        {
            userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
            role: {
                type: String,
                enum: ROLES,
                required: true,
            },
        },
    ],
}, { timestamps: true });
export const Board = mongoose.model('Board', BoardSchema);
