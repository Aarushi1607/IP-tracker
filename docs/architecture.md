# IPTrack Architecture

IPTrack is an institutional system to submit, document, manage, and track intellectual property (IP) applications. This repository hosts the **Applicant (user) dashboard** (`frontend/`) and the **FastAPI backend** (`backend/`). An Admin dashboard is in the broader project scope, and a pre-built AI chatbot will be integrated in a later phase.

## Phase 1 Scope

Phase 1 establishes the runnable project skeleton, verified health endpoints, Dockerized PostgreSQL configuration, and strict architectural boundaries. No authentication, database tables, migrations, dashboards, forms, uploads, mock data, or chatbot features exist yet.

## Architectural Layers

```text
Browser (React SPA via Vite + React Router)
  └── frontend/src/services/        Typed HTTP calls with timeouts
        └── HTTP/JSON (CORS: FRONTEND_ORIGIN only)
              └── backend/app/api/v1/   Route handlers & HTTP status mapping
                    └── backend/app/services/   Business logic (future phases)
                          └── backend/app/models/ + db/session.py   SQLAlchemy ORM
                                └── PostgreSQL 18 (Docker, 127.0.0.1:5432)
```

1. **Presentation Layer (`frontend/`)**
   - Vite, React, TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite`), React Router (`react-router`), `@fontsource-variable/inter`, and `shadcn/ui` base tooling.
   - Responsible strictly for rendering UI, handling user interaction, and calling the backend API over HTTP.
   - **Rule:** Business logic and direct database access stay in FastAPI.
   - `/design-system` is guarded by `import.meta.env.DEV` and excluded from production bundles (`dist/`).

2. **API Layer (`backend/app/api/v1/`)**
   - FastAPI routers, request/response validation via Pydantic (`backend/app/schemas/`), HTTP status codes, and safe error formatting.
   - Never expose credentials, connection strings, internal exception messages, or stack traces to clients.
   - CORS allows only the configured `FRONTEND_ORIGIN`.

3. **Service Layer (`backend/app/services/`)**
   - Reserved for application business logic, workflow transitions, and authorization checks in later phases.

4. **Data Access Layer (`backend/app/db/`, `backend/app/models/`)**
   - SQLAlchemy 2.x engine and session factory using Psycopg 3 (`postgresql+psycopg://`).
   - Short connection timeout (`db_connect_timeout_seconds = 3`) so health checks fail fast and the API still boots when PostgreSQL is stopped.

5. **Database Layer (`docker-compose.yml`)**
   - Single PostgreSQL 18 service (`postgres:18-alpine`), database `iptrack`, bound strictly to `127.0.0.1:5432`.
   - Named volume mounted at `/var/lib/postgresql` (the required mount path for PostgreSQL 18+).

## Folder Structure

```text
IP-tracker/
├── .env.example                 # Root Docker Compose env template (POSTGRES_PASSWORD)
├── .gitignore                   # Excludes .env files, deps, build output, uploads, design-reference/
├── docker-compose.yml           # Local PostgreSQL 18 service
├── README.md                    # Setup, run, and troubleshooting guide
├── docs/
│   └── architecture.md          # This document
├── design-reference/            # Local-only design assets (gitignored)
│   ├── dashboard-template/      # Primary applicant dashboard template
│   ├── templates/               # Design system / token sheets
│   ├── components/              # SVG component references
│   └── icons/                   # Custom icon set (currently empty)
├── backend/
│   ├── .env.example             # Backend environment variable template
│   ├── requirements.txt         # Python dependencies
│   └── app/
│       ├── main.py              # FastAPI app factory & CORS middleware
│       ├── api/v1/
│       │   ├── router.py        # Aggregates v1 routers
│       │   └── health.py        # /health and /health/db endpoints
│       ├── core/config.py       # pydantic-settings configuration
│       ├── db/session.py        # Lazy SQLAlchemy engine, get_db, SELECT 1 check
│       ├── models/              # ORM models (future phases)
│       ├── schemas/             # Pydantic schemas (future phases)
│       └── services/            # Business logic (future phases)
└── frontend/
    ├── .env.example             # VITE_API_BASE_URL template
    ├── index.html               # Vite SPA HTML entry
    ├── vite.config.ts           # Vite + React + Tailwind v4 config (port 5173)
    ├── public/favicon.ico       # Static app favicon
    └── src/
        ├── main.tsx             # React root, Inter font, BrowserRouter
        ├── App.tsx              # React Router routes & dev-only /design-system
        ├── vite-env.d.ts        # Typed import.meta.env definitions
        ├── styles/
        │   └── globals.css      # Light-only design tokens & Tailwind v4 theme
        ├── pages/               # Route pages (7 sidebar, system-status, dev design-system, 404)
        ├── components/
        │   ├── ui/              # Design-system & shadcn/ui base components
        │   ├── layout/          # AppShell and NavItem
        │   └── common/          # Shared components (SystemStatus, PhaseEmptyState)
        ├── features/            # Feature modules (future phases)
        ├── services/            # Typed API client calls with AbortController timeout
        ├── types/               # Strict TypeScript interfaces (no `any`)
        └── lib/                 # Shared frontend utilities (navigation, cn helper)
```

## Request Flow (Health Check)

1. The user opens `http://localhost:5173/system-status`.
2. `SystemStatusPage` renders `SystemStatus` (`frontend/src/components/common/system-status.tsx`).
3. On mount (and when clicking **Retry**), `SystemStatus` runs two independent requests in parallel through `frontend/src/services/health.ts` with a request timeout:
   - `GET {VITE_API_BASE_URL}/health`
     - `200 {"status":"ok"}` → API state: `connected`
     - Network error / timeout / non-200 → API state: `unavailable`
   - `GET {NEXT_PUBLIC_API_BASE_URL}/health/db`
     - `200 {"status":"ok","database":"connected"}` → Database state: `connected`
     - `503 {"status":"error","database":"unavailable"}` (or error/timeout) → Database state: `unavailable`
4. A `503` from `/health/db` **only** marks Database as `unavailable`; if `/health` returned `200`, API remains `connected`.

## Security Rule: Role AND Ownership (Future Phases)

Every future protected endpoint **must** enforce both:

1. **Role check:** Verify the authenticated principal holds a role permitted to perform the action (e.g., `applicant` vs. `admin`).
2. **Ownership check:** For applicant-scoped resources (applications, documents, messages, timeline events, notifications), verify the resource belongs to the authenticated user (`resource.owner_id == current_user.id`) at the query/service layer.

Additional rules:
- Never trust `user_id`, `role`, or ownership fields sent by the client.
- Return consistent `403`/`404` responses without leaking whether another user's record exists.
- Validate all inputs with Pydantic schemas on the server, regardless of client-side validation.

## Design Asset Rules (Mandatory for All Phases)

Design assets live in `design-reference/` (gitignored):

- `design-reference/dashboard-template/` — primary source for layout, sidebar, header, colors, typography, spacing, and page structure.
- `design-reference/templates/` — design system and token reference sheets.
- `design-reference/components/` — SVG component references.
- `design-reference/icons/` — custom icon assets (to be supplied before UI icon work).

Rules:
1. Use the provided dashboard template as the primary visual source.
2. Use the provided components and icons — no substitute designs or icon sets. (`lucide-react` may remain installed as a `shadcn` dependency, but must **not** be used in the UI.)
3. `shadcn/ui` is a functional base only; restyle it to match the provided design assets in Phase 2+.
4. If an asset is missing or conflicts with another asset, ask before improvising.
5. Never edit, rename, move, or delete original reference files.
6. Before building any UI in a phase, list the assets found and how each will be used.
