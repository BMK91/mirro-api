# Mirro API

Prebuilt backend server for **Mirro** (Express, Socket.IO, Yjs, Mongoose).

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

3. **Seed database** *(optional)*
   ```bash
   npm run seed
   ```

4. **Start server**
   ```bash
   npm start
   ```

API endpoints are served under `/api/v1`. Health check: `GET /health`.
