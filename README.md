# IPTrack (Applicant Dashboard)

Phase 1 project foundation for **IPTrack**, an institutional system to submit, document, manage, and track intellectual property applications.

- **Frontend:** Vite, React, TypeScript (strict), Tailwind CSS v4, React Router, shadcn/ui base (`frontend/`)
- **Backend:** FastAPI, Uvicorn, pydantic-settings, SQLAlchemy 2, Psycopg 3 (`backend/`)
- **Database:** PostgreSQL 18 via Docker Compose (`docker-compose.yml`, bound to `127.0.0.1:5432`)
- **Scope note:** This branch (`applicant-dashboard`) implements only Phase 1 (runnable frontend, backend, and health checks). No auth, tables, dashboards, forms, or chatbot are included yet.

See [docs/architecture.md](docs/architecture.md) for layers, folder structure, request flow, design asset rules, and future authorization rules.

---

## Prerequisites

- **Node.js** (LTS / v20+ recommended) and **npm**
- **Python 3.11+**
- **Docker Desktop** (with Docker Compose v2)

---

## 1. Environment Files

Create the three local `.env` files from their templates. Never commit real `.env` files.

### Windows (PowerShell)
```powershell
Copy-Item .env.example .env
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env.local
```

### macOS / Linux
```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Edit:
- **Root `.env`**: set `POSTGRES_PASSWORD` to your chosen database password.
- **`backend/.env`**: replace `YOUR_PASSWORD` in `DATABASE_URL` with the **URL-encoded** version of that exact same password.
- **`frontend/.env.local`**: leave as `VITE_API_BASE_URL=http://localhost:8000/api/v1` unless you change the backend host/port.

### URL-encoding special characters in `DATABASE_URL`

If your PostgreSQL password contains special characters, raw characters can break URL parsing in `DATABASE_URL`. Encode them using percent-encoding:

| Character | Encoded | Character | Encoded |
| :--- | :--- | :--- | :--- |
| `@` | `%40` | `#` | `%23` |
| `:` | `%3A` | `%` | `%25` |
| `/` | `%2F` | `?` | `%3F` |
| `&` | `%26` | `=` | `%3D` |
| `+` | `%2B` | space | `%20` |

Generate the encoded value locally with Python (do not paste your password into chat):

```bash
python -c "import getpass, urllib.parse; print(urllib.parse.quote(getpass.getpass(), safe=''))"
```

Keep the raw password in root `.env` (`POSTGRES_PASSWORD`) and put the encoded password in `backend/.env` (`DATABASE_URL`).

---

## 2. Start PostgreSQL (Docker)

Make sure Docker Desktop is running, then from the repository root:

```bash
docker compose up -d
docker compose ps
```

Wait until the container status shows `healthy`. Verify from the container:

```bash
docker compose exec postgres pg_isready -U postgres -d iptrack
```

> **Note:** `docker-compose.yml` uses `postgres:18-alpine` with the named volume mounted at `/var/lib/postgresql` (required for PostgreSQL 18+). The port is bound to `127.0.0.1:5432` only.

To stop PostgreSQL (for example, to test the `unavailable` state):

```bash
docker compose stop postgres
```

---

## 3. Setup & Run Backend (FastAPI)

### Windows (PowerShell)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### macOS / Linux
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend runs at `http://127.0.0.1:8000`. The API starts cleanly even when PostgreSQL is stopped.

---

## 4. Setup & Run Frontend (Vite + React)

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.
- Dashboard shell: `http://localhost:5173/`
- System status: `http://localhost:5173/system-status` (`IPTrack`, API status, Database status: `checking`, `connected`, `unavailable`, and **Retry** button)
- Design system (dev only): `http://localhost:5173/design-system` (omitted from production builds)

---

## 5. Verify Health Endpoints

With both apps running:

- `GET http://localhost:8000/api/v1/health`
  - Expected: `200 OK` → `{"status":"ok"}`
- `GET http://localhost:8000/api/v1/health/db`
  - With PostgreSQL running: `200 OK` → `{"status":"ok","database":"connected"}`
  - With PostgreSQL stopped: `503 Service Unavailable` → `{"status":"error","database":"unavailable"}`

When PostgreSQL is stopped, the frontend displays:
- **API:** `connected`
- **Database:** `unavailable`

### Frontend checks
```bash
cd frontend
npx tsc --noEmit
npm run lint
npm run build
```

---

## 6. Design Reference Assets

Local design reference files are stored under `design-reference/` (gitignored so they are not committed):

- `design-reference/dashboard-template/`
- `design-reference/templates/`
- `design-reference/components/`
- `design-reference/icons/` (currently empty)

Do not edit, rename, move, or delete original reference files.

---

## 7. Troubleshooting

- **`failed to connect to the docker API` / pipe not found:** Start Docker Desktop and wait until it finishes initializing before running `docker compose up -d`.
- **Port `5432` already in use:** Stop the existing local PostgreSQL service or container, or change the host port mapping in `docker-compose.yml` (e.g. `"127.0.0.1:5433:5432"`) and update `backend/.env` to match.
- **`/api/v1/health/db` returns `503` even though Docker is healthy:**
  - Confirm `backend/.env` exists and `DATABASE_URL` matches `POSTGRES_PASSWORD` in root `.env`.
  - If your password contains special characters, make sure it is URL-encoded in `backend/.env`.
  - Restart Uvicorn after editing `backend/.env` (`get_settings()` is cached).
  - If you changed `POSTGRES_PASSWORD` after the volume was already created, PostgreSQL will not update the stored password automatically; recreate the volume with `docker compose down -v && docker compose up -d` (deletes local DB data).
- **CORS error in the browser:** Ensure `FRONTEND_ORIGIN` in `backend/.env` exactly matches the browser URL (e.g. `http://localhost:5173`, no trailing slash). Notice `localhost` and `127.0.0.1` are treated as different origins.
- **PowerShell script execution blocked when activating `.venv`:** Run `.\.venv\Scripts\uvicorn.exe app.main:app --reload --host 127.0.0.1 --port 8000` directly without activating, or allow local scripts with `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **PostgreSQL 18 volume error on older configs:** Ensure `docker-compose.yml` mounts the named volume at `/var/lib/postgresql`, not `/var/lib/postgresql/data`.
