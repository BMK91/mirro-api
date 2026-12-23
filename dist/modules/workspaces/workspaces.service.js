import { v4 as uuidv4 } from 'uuid';
import { workspaceRepository } from './workspaces.repository.js';
import { boardRepository } from '../boards/boards.repository.js';
export const workspaceService = {
    listForUser(userId) {
        return workspaceRepository.findByUserId(userId);
    },
    createWorkspace(userId, name) {
        return workspaceRepository.createWithOwner({ name, ownerId: userId });
    },
    listBoards(workspaceId) {
        return boardRepository.findByWorkspaceId(workspaceId);
    },
    createBoard(workspaceId, userId, title) {
        return boardRepository.createWithOwner({
            workspaceId,
            title,
            ownerId: userId,
            shareToken: uuidv4(),
        });
    },
};
