import http from 'http';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Server as SocketIOServer } from 'socket.io';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { setupSocketServer } from './realtime/socketServer.js';
function getCorsOrigin() {
    if (env.CORS_ORIGIN === '*')
        return true;
    const origins = env.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean);
    return origins.length === 1 ? origins[0] : origins;
}
export function createApp() {
    const app = express();
    const corsOptions = { origin: getCorsOrigin(), credentials: true };
    app.use(cors(corsOptions));
    app.use(express.json({ limit: '5mb' }));
    app.get('/health', (_req, res) => {
        res.json({ ok: true });
    });
    app.use('/api/v1', apiRoutes);
    app.use(errorHandler);
    return app;
}
async function main() {
    await mongoose.connect(env.MONGODB_URI);
    console.log('Connected to MongoDB');
    const app = createApp();
    const server = http.createServer(app);
    const io = new SocketIOServer(server, {
        cors: { origin: getCorsOrigin(), credentials: true },
    });
    setupSocketServer(io);
    server.listen(env.PORT, () => {
        console.log(`Mirro server listening on port ${env.PORT}`);
    });
}
if (env.NODE_ENV !== 'test') {
    main().catch((err) => {
        console.error('Failed to start server:', err);
        process.exit(1);
    });
}
