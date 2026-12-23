import mongoose, { Schema } from 'mongoose';
import { ROLES, Role as RoleEnum } from '@mirro/shared';
const WorkspaceSchema = new Schema({
    name: { type: String, required: true, trim: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [
        {
            userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
            role: {
                type: String,
                enum: ROLES,
                default: RoleEnum.EDITOR,
            },
        },
    ],
}, { timestamps: true });
export const Workspace = mongoose.model('Workspace', WorkspaceSchema);
