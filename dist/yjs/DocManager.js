import * as Y from 'yjs';
import { v4 as uuidv4 } from 'uuid';
import { hasRole } from '@mirro/shared';
import { BoardSnapshot } from '../models/BoardSnapshot.js';
import { BoardUpdate } from '../models/BoardUpdate.js';
const COMPACTION_THRESHOLD = 50;
export class DocManager {
    docs = new Map();
    loading = new Map();
    listeners = new Set();
    onUpdate(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }
    async getDoc(boardId) {
        const managed = await this.getManagedDoc(boardId);
        managed.lastAccessed = Date.now();
        return managed.doc;
    }
    async getManagedDoc(boardId) {
        const existing = this.docs.get(boardId);
        if (existing)
            return existing;
        const inflight = this.loading.get(boardId);
        if (inflight)
            return inflight;
        const promise = this.loadFromDb(boardId).finally(() => {
            this.loading.delete(boardId);
        });
        this.loading.set(boardId, promise);
        return promise;
    }
    async loadFromDb(boardId) {
        const doc = new Y.Doc();
        let version = 0;
        let seq = 0;
        const latestSnapshot = await BoardSnapshot.findOne({ boardId }).sort({ version: -1 }).lean();
        if (latestSnapshot) {
            Y.applyUpdate(doc, new Uint8Array(latestSnapshot.snapshot.buffer), 'db-load');
            version = latestSnapshot.version;
        }
        const updates = await BoardUpdate.find({ boardId }).sort({ seq: 1 }).lean();
        for (const u of updates) {
            Y.applyUpdate(doc, new Uint8Array(u.update.buffer), 'db-load');
            if (u.seq > seq)
                seq = u.seq;
        }
        const managed = {
            doc,
            seq,
            version,
            pendingUpdates: updates.length,
            lastAccessed: Date.now(),
        };
        doc.on('update', (update, origin) => {
            if (origin === 'db-load')
                return;
            for (const listener of this.listeners) {
                listener(boardId, update, origin);
            }
            void this.persistUpdate(boardId, managed, update);
        });
        this.docs.set(boardId, managed);
        return managed;
    }
    async persistUpdate(boardId, managed, update) {
        managed.seq += 1;
        managed.pendingUpdates += 1;
        const seq = managed.seq;
        await BoardUpdate.create({
            boardId,
            seq,
            update: Buffer.from(update),
        });
        if (managed.pendingUpdates >= COMPACTION_THRESHOLD) {
            await this.compactSnapshot(boardId, managed);
        }
    }
    async compactSnapshot(boardId, managed) {
        const m = managed ?? (await this.getManagedDoc(boardId));
        m.version += 1;
        const state = Y.encodeStateAsUpdate(m.doc);
        await BoardSnapshot.create({
            boardId,
            version: m.version,
            snapshot: Buffer.from(state),
        });
        await BoardUpdate.deleteMany({ boardId, seq: { $lte: m.seq } });
        m.pendingUpdates = 0;
        return m.version;
    }
    async listVersions(boardId) {
        return BoardSnapshot.find({ boardId })
            .sort({ version: -1 })
            .select('version label createdAt')
            .lean();
    }
    async restoreVersion(boardId, version) {
        const snap = await BoardSnapshot.findOne({ boardId, version }).lean();
        if (!snap)
            return false;
        const managed = await this.getManagedDoc(boardId);
        const targetDoc = new Y.Doc();
        Y.applyUpdate(targetDoc, new Uint8Array(snap.snapshot.buffer));
        const targetObjects = targetDoc.getMap('objects');
        const currentObjects = managed.doc.getMap('objects');
        managed.doc.transact(() => {
            for (const key of Array.from(currentObjects.keys())) {
                if (!targetObjects.has(key)) {
                    currentObjects.delete(key);
                }
            }
            for (const [key, val] of targetObjects.entries()) {
                currentObjects.set(key, val);
            }
        }, 'version-restore');
        await this.compactSnapshot(boardId, managed);
        return true;
    }
    async applyClientUpdate(boardId, update, socketId, role) {
        if (!hasRole(role, 'editor')) {
            return false;
        }
        const doc = await this.getDoc(boardId);
        Y.applyUpdate(doc, update, `socket:${socketId}`);
        return true;
    }
    // --- REST-to-CRDT Bridge ---
    async getObjects(boardId) {
        const doc = await this.getDoc(boardId);
        const objectsMap = doc.getMap('objects');
        return Array.from(objectsMap.values());
    }
    async createObject(boardId, input, userId) {
        const doc = await this.getDoc(boardId);
        const objectsMap = doc.getMap('objects');
        const id = input.id ?? uuidv4();
        const obj = {
            ...input,
            id,
            createdBy: userId,
            updatedAt: Date.now(),
        };
        doc.transact(() => {
            objectsMap.set(id, obj);
        }, 'rest-api');
        return obj;
    }
    async updateObject(boardId, objectId, patch) {
        const doc = await this.getDoc(boardId);
        const objectsMap = doc.getMap('objects');
        const existing = objectsMap.get(objectId);
        if (!existing)
            return null;
        const updated = {
            ...existing,
            ...patch,
            id: objectId,
            updatedAt: Date.now(),
        };
        doc.transact(() => {
            objectsMap.set(objectId, updated);
        }, 'rest-api');
        return updated;
    }
    async deleteObject(boardId, objectId) {
        const doc = await this.getDoc(boardId);
        const objectsMap = doc.getMap('objects');
        if (!objectsMap.has(objectId))
            return false;
        doc.transact(() => {
            objectsMap.delete(objectId);
        }, 'rest-api');
        return true;
    }
}
export const docManager = new DocManager();
