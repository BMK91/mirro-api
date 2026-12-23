import * as Y from 'yjs';
import type { BoardObject, CreateObjectInput, Role, UpdateObjectInput } from '@mirro/shared';
interface ManagedDoc {
    doc: Y.Doc;
    seq: number;
    version: number;
    pendingUpdates: number;
    lastAccessed: number;
}
export type UpdateListener = (boardId: string, update: Uint8Array, origin: unknown) => void;
export declare class DocManager {
    private docs;
    private loading;
    private listeners;
    onUpdate(listener: UpdateListener): () => void;
    getDoc(boardId: string): Promise<Y.Doc>;
    private getManagedDoc;
    private loadFromDb;
    private persistUpdate;
    compactSnapshot(boardId: string, managed?: ManagedDoc): Promise<number>;
    listVersions(boardId: string): Promise<(import("mongoose").FlattenMaps<import("../models/BoardSnapshot.js").IBoardSnapshot> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[]>;
    restoreVersion(boardId: string, version: number): Promise<boolean>;
    applyClientUpdate(boardId: string, update: Uint8Array, socketId: string, role: Role): Promise<boolean>;
    getObjects(boardId: string): Promise<BoardObject[]>;
    createObject(boardId: string, input: CreateObjectInput, userId?: string): Promise<BoardObject>;
    updateObject(boardId: string, objectId: string, patch: UpdateObjectInput): Promise<BoardObject | null>;
    deleteObject(boardId: string, objectId: string): Promise<boolean>;
}
export declare const docManager: DocManager;
export {};
