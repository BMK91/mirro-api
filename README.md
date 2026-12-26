# Mirro API

Prebuilt backend server for **Mirro** (Express, Socket.IO, Yjs, Mongoose).

## Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (apps/web - Next.js)"]
        UI["Canvas UI & Toolbar<br/>(Konva + Tailwind CSS)"]
        State["TanStack Query +<br/>React Hook Form"]
        YClient["Yjs Client +<br/>Socket.IO Client"]
        Export["Export Utility<br/>(Canvas 2D / SVG / PDF)"]
    end

    subgraph Shared["packages/shared"]
        Schemas["Zod Schemas, Enums<br/>& Role Constants"]
    end

    subgraph Server["Backend (apps/server - Express)"]
        API["REST API (/api/v1)<br/>Auth / Workspaces / Boards /<br/>Objects / Comments / Notifications"]
        WS["Socket.IO Server<br/>(Board & User Rooms)"]
        DocMgr["Yjs DocManager<br/>(RBAC-checked CRDT)"]
    end

    DB[("MongoDB<br/>(Mongoose)")]

    UI --> State
    UI --> YClient
    UI --> Export
    State -- "HTTPS + HttpOnly Cookie" --> API
    YClient -- "WebSocket (Yjs Sync & Awareness)" --> WS
    API --> DocMgr
    WS --> DocMgr
    API --> DB
    DocMgr --> DB
    Schemas -.-> Client
    Schemas -.-> Server
```

## Run Locally

1. **Install runtime dependencies**

   ```bash
   npm install --omit=dev
   ```

2. **Configure environment variables** (`.env` or system env)
   - `PORT` (default `4000`)
   - `MONGODB_URI` (default `mongodb://localhost:27017/mirro`)
   - `REDIS_URL` (default `redis://localhost:6379`)
   - `JWT_SECRET`
   - `CORS_ORIGIN` (comma-separated origins, e.g. `http://localhost:3000`)
   - `OWNER_EMAIL` / `OWNER_PASSWORD` (for seeding)

3. **Seed database** _(optional)_

   ```bash
   npm run seed
   ```

4. **Start server**
   ```bash
   npm start
   ```

API endpoints are served under `/api/v1`. Health check: `GET /health`.
