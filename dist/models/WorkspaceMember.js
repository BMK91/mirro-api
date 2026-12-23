import mongoose, { Schema } from 'mongoose';
import { ROLES, Role as RoleEnum } from '@mirro/shared';
const WorkspaceMemberSchema = new Schema({
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    role: {
        type: String,
        enum: ROLES,
        default: RoleEnum.EDITOR,
    },
}, { timestamps: true });
WorkspaceMemberSchema.index({ workspaceId: 1, userId: 1 }, { unique: true });
export const WorkspaceMember = mongoose.model('WorkspaceMember', WorkspaceMemberSchema);
