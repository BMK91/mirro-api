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

## Evaluation API Reference (CRUD Example)

Requires `ENABLE_EVAL_HOOKS=true` in your environment. All object operations go through the same Yjs CRDT (`DocManager`) as the live canvas.

Replace `<BASE_URL>` with `http://localhost:4000` (or your deployed API URL), and substitute `<BOARD_ID>`, `<OBJECT_ID>`, and tokens from step 1.

### 1. Create Eval Session (4 Users + Board)
```bash
curl -X POST <BASE_URL>/api/v1/eval/session
```
Response (`201 Created`):
```json
{
  "board_id": "<BOARD_ID>",
  "owner_token": "<OWNER_TOKEN>",
  "editor_token": "<EDITOR_TOKEN>",
  "commenter_token": "<COMMENTER_TOKEN>",
  "viewer_token": "<VIEWER_TOKEN>"
}
```

### 2. Create Object (`owner` / `editor`)
```bash
curl -X POST <BASE_URL>/api/v1/boards/<BOARD_ID>/objects \
  -H "Authorization: Bearer <OWNER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"type":"sticky","x":100,"y":120,"w":200,"h":120,"text":"Hello Mirro"}'
```
Supported `type` values: `sticky`, `rect`, `diamond`, `ellipse`, `text`, `connector`, `frame`.

### 3. Read / List Objects (`owner` / `editor` / `commenter` / `viewer`)
```bash
curl <BASE_URL>/api/v1/boards/<BOARD_ID>/objects \
  -H "Authorization: Bearer <VIEWER_TOKEN>"
```

### 4. Update Object (`owner` / `editor`)
```bash
curl -X PATCH <BASE_URL>/api/v1/boards/<BOARD_ID>/objects/<OBJECT_ID> \
  -H "Authorization: Bearer <EDITOR_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"text":"Updated text","x":250}'
```

### 5. Delete Object (`owner` / `editor`)
```bash
curl -X DELETE <BASE_URL>/api/v1/boards/<BOARD_ID>/objects/<OBJECT_ID> \
  -H "Authorization: Bearer <OWNER_TOKEN>"
```
