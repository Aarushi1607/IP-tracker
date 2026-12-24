# IPTrack Architecture

IPTrack is an institutional system to submit, document, manage, and track intellectual property (IP) applications. This repository hosts the **Applicant (user) dashboard** (`frontend/`), backed directly by **Supabase** (Auth, PostgreSQL, and Row Level Security). An Admin dashboard is in the broader project scope, and a pre-built AI chatbot will be integrated in a later phase.

## Current Scope

The repository contains the Vite + React + TypeScript frontend shell, design system, single typed Supabase client, and a `/system-status` check against Supabase Auth health. No login screens, data tables UI, uploads, or chatbot features exist yet.

## Architectural Layers

```text
Browser (React SPA via Vite + React Router)
  ├── frontend/src/services/        Typed service calls & timeouts
  └── frontend/src/lib/supabase.ts  Single typed Supabase client (publishable key only)
        └── HTTPS (apikey: VITE_SUPABASE_PUBLISHABLE_KEY)
              └── Supabase Platform
                    ├── Supabase Auth (/auth/v1/health, future auth flows)
                    └── PostgreSQL + Row Level Security (RLS = security boundary)
```

1. **Presentation Layer (`frontend/`)**
   - Vite, React, TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite`), React Router (`react-router`), `@fontsource-variable/inter`, and `shadcn/ui` base tooling.
   - `/design-system` is guarded by `import.meta.env.DEV` and excluded from production bundles (`dist/`).

2. **Client Integration Layer (`frontend/src/lib/supabase.ts`, `frontend/src/services/`)**
   - Exposes **one** typed `@supabase/supabase-js` client (`supabase`) using only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
   - `frontend/src/types/supabase.ts` holds a placeholder `Database` type (no table definitions yet).
   - Never use, import, or store a Supabase secret or `service_role` key in the frontend.

3. **Backend & Data Layer (Supabase)**
   - Supabase replaces the previous FastAPI + local PostgreSQL + Docker setup.
   - All browser-initiated database access goes directly to Supabase and **must** be protected by **Row Level Security (RLS)**.

## Folder Structure

```text
IP-tracker/
├── .gitignore                   # Ignores all real .env files, deps, dist, uploads, design-reference/
├── README.md                    # Setup, run, and troubleshooting guide
├── docs/
│   └── architecture.md          # This document
├── design-reference/            # Local-only design assets (gitignored)
│   ├── dashboard-template/      # Primary applicant dashboard template
│   ├── templates/               # Design system / token sheets
│   ├── components/              # SVG component references
│   └── icons/                   # Custom icon set (currently empty)
└── frontend/
    ├── .env.example             # VITE_SUPABASE_URL & VITE_SUPABASE_PUBLISHABLE_KEY placeholders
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
        ├── services/            # Typed service helpers (Supabase Auth health check)
        ├── types/               # Strict TypeScript interfaces (health, supabase placeholder)
        └── lib/                 # Shared utilities (supabase client, navigation, cn helper)
```

## Request Flow (System Status)

1. The user opens `http://localhost:5173/system-status`.
2. `SystemStatusPage` renders `SystemStatus` (`frontend/src/components/common/system-status.tsx`).
3. On mount (and when clicking **Retry**), `SystemStatus` calls `checkSupabaseAuthHealth()` (`frontend/src/services/health.ts`) with an `8000ms` timeout:
   - Reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` via `getSupabaseConfig()`.
   - If missing or invalid → state: `unavailable` (`configured: false`).
   - Sends `GET {VITE_SUPABASE_URL}/auth/v1/health` with header `apikey: {VITE_SUPABASE_PUBLISHABLE_KEY}`.
   - HTTP `200` → state: `connected`. Non-200 / network error / timeout → state: `unavailable`.
4. No database table data is read during the health check, and no URLs, keys, or error details are exposed.

## Security Boundary: Row Level Security (RLS)

Because the frontend communicates directly with Supabase using the public **publishable** key, **PostgreSQL Row Level Security (RLS) is the sole security boundary** for all data access. Client-side checks, route guards, and UI hiding are for UX only and are **not** security controls.

> **Status: REQUIRED BUT NOT YET IMPLEMENTED.**
> Current Supabase policies allow **public read**. Per-user ownership and role-based RLS policies have **not** been implemented yet.

Required rules before shipping authentication or real applicant data:
1. Enable RLS on every application table with default-deny (no anonymous or public access to private applicant data).
2. Enforce **role AND ownership** inside RLS policies (e.g., applicants may only `SELECT`, `INSERT`, `UPDATE`, or `DELETE` records tied to `auth.uid()`, while admin access is gated by a trusted server-managed role claim or table).
3. Never trust client-supplied `user_id`, `role`, or ownership fields.
4. Never expose or commit a Supabase **secret** or **`service_role`** key in the frontend repository, browser bundles, or `.env.local`.

## Design Asset Rules (Mandatory for All Phases)

Design assets live in `design-reference/` (gitignored):

- `design-reference/dashboard-template/` — primary source for layout, sidebar, header, colors, typography, spacing, and page structure.
- `design-reference/templates/` — design system and token reference sheets.
- `design-reference/components/` — SVG component references.
- `design-reference/icons/` — custom icon assets (currently empty).

Rules:
1. Use the provided dashboard template as the primary visual source.
2. Use the provided components and icons — no substitute designs or icon sets. (`lucide-react` may remain installed as a `shadcn` dependency, but must **not** be used in the UI.)
3. `shadcn/ui` is a functional base only; restyle it to match the provided design assets.
4. If an asset is missing or conflicts with another asset, ask before improvising.
5. Never edit, rename, move, or delete original reference files.
6. Before building any UI in a phase, list the assets found and how each will be used.
