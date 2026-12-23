import { Workspace } from '../../models/Workspace.js';
import { WorkspaceMember } from '../../models/WorkspaceMember.js';
export const workspaceRepository = {
    findByUserId(userId) {
        return Workspace.find({
            $or: [{ ownerId: userId }, { 'members.userId': userId }],
        }).lean();
    },
    async createWithOwner(data) {
        const workspace = await Workspace.create({
            name: data.name,
            ownerId: data.ownerId,
            members: [{ userId: data.ownerId, role: 'owner' }],
        });
        await WorkspaceMember.create({
            workspaceId: workspace._id,
            userId: data.ownerId,
            role: 'owner',
        });
        return workspace;
    },
};
