import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { env } from './config/env.js';
import { User } from './models/User.js';
import { Workspace } from './models/Workspace.js';
import { WorkspaceMember } from './models/WorkspaceMember.js';
import { Board } from './models/Board.js';
import { BoardMember } from './models/BoardMember.js';
import { docManager } from './yjs/DocManager.js';
export async function seedMasterData() {
    const envOwnerEmail = env.OWNER_EMAIL.toLowerCase();
    const envOwnerName = envOwnerEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
    const owners = [
        {
            email: envOwnerEmail,
            name: envOwnerName,
            password: env.OWNER_PASSWORD,
            avatarColor: '#3b82f6',
        },
        {
            email: 'joseph.miller@test.com',
            name: 'Joseph Miller',
            password: 'Joseph@test?',
            avatarColor: '#10b981',
        },
        {
            email: 'sarah.baxter@test.com',
            name: 'Sarah Baxter',
            password: 'Sarah@test?',
            avatarColor: '#8b5cf6',
        },
    ];
    for (const seedOwner of owners) {
        let user = await User.findOne({ email: seedOwner.email });
        if (!user) {
            const passwordHash = await bcrypt.hash(seedOwner.password, 10);
            user = await User.create({
                email: seedOwner.email,
                passwordHash,
                name: seedOwner.name,
                avatarColor: seedOwner.avatarColor,
            });
            console.log(`Seeded owner user: ${seedOwner.name} (${seedOwner.email})`);
        }
        let workspace = await Workspace.findOne({ ownerId: user._id });
        if (!workspace) {
            workspace = await Workspace.create({
                name: `${user.name}'s Workspace`,
                ownerId: user._id,
                members: [{ userId: user._id, role: 'owner' }],
            });
        }
        await WorkspaceMember.updateOne({ workspaceId: workspace._id, userId: user._id }, { $setOnInsert: { workspaceId: workspace._id, userId: user._id, role: 'owner' } }, { upsert: true });
        let board = await Board.findOne({ workspaceId: workspace._id, ownerId: user._id });
        if (!board) {
            board = await Board.create({
                workspaceId: workspace._id,
                title: 'My First Board',
                ownerId: user._id,
                shareToken: uuidv4(),
                permissions: [{ userId: user._id, role: 'owner' }],
            });
            await docManager.createObject(board.id, {
                type: 'sticky',
                x: 120,
                y: 120,
                w: 200,
                h: 140,
                text: `Welcome, ${user.name}! Double-click or use the toolbar to add notes and shapes.`,
            }, user.id);
            console.log(`Seeded default board for ${user.name}: ${board.id}`);
        }
        await BoardMember.updateOne({ boardId: board._id, userId: user._id }, { $setOnInsert: { boardId: board._id, userId: user._id, role: 'owner' } }, { upsert: true });
    }
}
async function run() {
    await mongoose.connect(env.MONGODB_URI);
    await seedMasterData();
    await mongoose.disconnect();
    console.log('Seed complete');
}
run().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
