import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { userRepository } from './user.repository.js';
import { workspaceRepository } from '../workspaces/workspaces.repository.js';
import { boardRepository } from '../boards/boards.repository.js';
import { signToken } from '../../middleware/auth.js';
const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
export const authService = {
    async register(input) {
        const existing = await userRepository.findByEmail(input.email);
        if (existing) {
            return { status: 409, error: 'Email already registered' };
        }
        const passwordHash = await bcrypt.hash(input.password, 10);
        const avatarColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        const user = await userRepository.create({
            email: input.email,
            passwordHash,
            name: input.name,
            avatarColor,
        });
        const workspace = await workspaceRepository.createWithOwner({
            name: `${user.name}'s Workspace`,
            ownerId: user.id,
        });
        const board = await boardRepository.createWithOwner({
            workspaceId: workspace.id,
            title: 'My First Board',
            ownerId: user.id,
            shareToken: uuidv4(),
        });
        const token = signToken({ userId: user.id, email: user.email, name: user.name });
        return {
            status: 201,
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                avatarColor: user.avatarColor,
            },
            defaultBoardId: board.id,
        };
    },
    async login(input) {
        const user = await userRepository.findByEmail(input.email);
        if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
            return { status: 401, error: 'Invalid credentials' };
        }
        const token = signToken({ userId: user.id, email: user.email, name: user.name });
        return {
            status: 200,
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                avatarColor: user.avatarColor,
            },
        };
    },
    async getCurrentUser(userId) {
        const user = await userRepository.findByIdPublic(userId);
        if (!user)
            return null;
        return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            avatarColor: user.avatarColor,
        };
    },
};
