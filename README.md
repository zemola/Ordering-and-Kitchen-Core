# TableTurn Phase 1: Ordering and Kitchen Core

Sweet Shop Billing, Pre-order, and Tray Stock System for **Mishti Ghar Sweets Pvt. Ltd., Kolkata** (LogicVeda `TableTurn`, Release 1.0).

## Repository Structure

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI (typecheck, build, test on PRs and main)
├── backend/                   # Node.js 22 + TypeScript + Express API
│   ├── .dockerignore
│   ├── Dockerfile             # Multi-stage production Docker build
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   └── src/
│       ├── app.ts             # Express app with /, /health, and /api/v1/health
│       └── app.test.ts        # Automated tests (node:test)
├── .env.example               # Sample environment variables
├── docker-compose.yml         # Local API + PostgreSQL 16 + Redis 7 stack
├── render.yaml                # Render Blueprint for staging deployment
├── Five_Owned_Areas.md        # Team ownership and Week 1 responsibilities
└── Client_Question_List.md    # Client requirements open questions
```

## Tech Stack (BRD Annexure A.1)

- **Backend (ready):** Node.js 22, TypeScript, Express
- **Data & Realtime (Docker services ready):** PostgreSQL 16, Redis 7 (Prisma, BullMQ, and Socket.io to be wired in next)
- **Frontend (planned):** React 18 with TypeScript
- **Infra & CI:** Docker, GitHub Actions, Render

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/zemola/Ordering-and-Kitchen-Core.git
cd Ordering-and-Kitchen-Core
```

### 2. Run locally with Docker Compose (recommended)

Copy the environment template if you want to customize ports or credentials:

```bash
cp .env.example .env
docker compose up --build
```

Verify the services are responding:

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/api/v1/health
```

Expected response from `/health` and `/api/v1/health`:

```json
{
  "status": "ok",
  "service": "tableturn-api",
  "environment": "development",
  "timestamp": "2026-12-28T16:30:00.000Z",
  "uptimeSeconds": 12
}
```

Stop the stack:

```bash
docker compose down
```

### 3. Run the API directly with Node.js 22

```bash
cd backend
npm ci
npm run dev
```

Available scripts in `backend/`:

- `npm run dev` — Run with live reload (`tsx watch`)
- `npm run typecheck` — TypeScript check without emitting files
- `npm run build` — Compile production JavaScript to `dist/`
- `npm start` — Run compiled server (`node dist/app.js`)
- `npm test` — Run automated tests (`node:test`)

## Staging Deployment (Render)

This repository includes a ready-to-use [`render.yaml`](./render.yaml) Blueprint targeting `backend/Dockerfile`:

1. Sign in to [Render](https://dashboard.render.com/).
2. Click **New** → **Blueprint** and connect `zemola/Ordering-and-Kitchen-Core` (`main` branch).
3. Review the `tableturn-api-staging` web service and click **Apply**.
4. Once deployed, confirm:
   - `https://<your-render-url>/` returns `200 OK`
   - `https://<your-render-url>/health` returns `200 OK`
   - `https://<your-render-url>/api/v1/health` returns `200 OK`

> Add the live Render staging URL here once provisioned.

## Health & Core Endpoints

| Method | Path | Purpose |
| :--- | :--- | :--- |
| `GET` | `/` | Service banner & link to health endpoint |
| `GET` | `/health` | Health check |
| `GET` | `/api/v1/health` | Fixed health check (BRD Annexure A.3) |

## Team & Working Practice

See [`Five_Owned_Areas.md`](./Five_Owned_Areas.md) for area ownership. Per BRD Annexure A.4:

- All changes go through reviewed pull requests on this single repository.
- Automated typecheck, build, and tests run via GitHub Actions on every PR.
- Record client answers that affect the build in the repository decision log with their dates.


Note: some project files were uploaded to the root folder and may need to move into backend/.
Note: some project files were uploaded to the root folder and may need to move into backend/.
Note: some project files were uploaded to the root folder and may need to move into backend/.
Note: some project files were uploaded to the root folder and may need to move into backend/.

