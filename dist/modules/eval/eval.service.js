import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { ROLES } from '@mirro/shared';
import { userRepository } from '../auth/user.repository.js';
import { Workspace } from '../../models/Workspace.js';
import { Board } from '../../models/Board.js';
import { signToken } from '../../middleware/auth.js';
export const evalService = {
    async createSession() {
        const suffix = uuidv4().slice(0, 8);
        const passwordHash = await bcrypt.hash('eval-pass-123', 6);
        const users = await Promise.all(ROLES.map((role) => userRepository.create({
            email: `eval-${role}-${suffix}@mirro.local`,
            passwordHash,
            name: `Eval ${role}`,
            avatarColor: '#3b82f6',
        })));
        const [owner, editor, commenter, viewer] = users;
        const members = [
            { userId: owner._id, role: ROLES[0] },
            { userId: editor._id, role: ROLES[1] },
            { userId: commenter._id, role: ROLES[2] },
            { userId: viewer._id, role: ROLES[3] },
        ];
        const workspace = await Workspace.create({
            name: `Eval Workspace ${suffix}`,
            ownerId: owner._id,
            members,
        });
        const board = await Board.create({
            workspaceId: workspace._id,
            title: `Eval Board ${suffix}`,
            ownerId: owner._id,
            shareToken: uuidv4(),
            permissions: members,
        });
        return {
            board_id: board.id,
            owner_token: signToken({ userId: owner.id, email: owner.email, name: owner.name }),
            editor_token: signToken({ userId: editor.id, email: editor.email, name: editor.name }),
            commenter_token: signToken({
                userId: commenter.id,
                email: commenter.email,
                name: commenter.name,
            }),
            viewer_token: signToken({ userId: viewer.id, email: viewer.email, name: viewer.name }),
        };
    },
};
