import { docManager } from '../../yjs/DocManager.js';
export const objectService = {
    getObjects(boardId) {
        return docManager.getObjects(boardId);
    },
    createObject(boardId, input, userId) {
        return docManager.createObject(boardId, input, userId);
    },
    updateObject(boardId, objectId, patch) {
        return docManager.updateObject(boardId, objectId, patch);
    },
    deleteObject(boardId, objectId) {
        return docManager.deleteObject(boardId, objectId);
    },
};
