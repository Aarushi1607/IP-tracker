# IPTrack (Applicant Dashboard)

**IPTrack** is an institutional system to submit, document, manage, and track intellectual property applications. This branch (`applicant-dashboard`) contains the applicant dashboard frontend shell, design system, and Supabase client foundation.

- **Frontend:** Vite, React, TypeScript (strict), Tailwind CSS v4, React Router, `@fontsource-variable/inter`, `@supabase/supabase-js`, shadcn/ui base (`frontend/`)
- **Backend / Database / Auth:** Supabase (managed PostgreSQL, Auth, and Row Level Security)
- **Scope note:** No login screens, data tables UI, uploads, or chatbot are implemented yet.

See [docs/architecture.md](docs/architecture.md) for layers, folder structure, request flow, design asset rules, and security boundaries (RLS).

---

## Prerequisites

- **Node.js** (LTS / v20+ recommended) and **npm**
- Access to the project's **Supabase** project URL and **publishable** key

---

## 1. Environment File

Create `frontend/.env.local` from `frontend/.env.example`. Never commit real `.env` files.

### Windows (PowerShell)
```powershell
Copy-Item frontend\.env.example frontend\.env.local
```

### macOS / Linux
```bash
cp frontend/.env.example frontend/.env.local
```

Set these values in `frontend/.env.local`:
- `VITE_SUPABASE_URL` — your Supabase project URL (e.g. `https://your-project-ref.supabase.co`)
- `VITE_SUPABASE_PUBLISHABLE_KEY` — your Supabase **publishable** key

> **Security:** Never place a Supabase **secret** or **`service_role`** key in the frontend, in `.env.example`, in client code, or in chat. Only the publishable key may be exposed to browser code.

---

## 2. Setup & Run Frontend (Vite + React)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`:
- Dashboard shell: `http://localhost:5173/`
- System status (Supabase Auth health check): `http://localhost:5173/system-status`
- Design system (dev only): `http://localhost:5173/design-system` (excluded from production builds)

---

## 3. Verify System Status

Open `http://localhost:5173/system-status`:
- Checks `GET {VITE_SUPABASE_URL}/auth/v1/health` using the `apikey` header with `VITE_SUPABASE_PUBLISHABLE_KEY`.
- Does **not** read any database table data.
- Displays `checking`, `connected`, or `unavailable`, with a **Retry** button.

### Frontend checks
```bash
cd frontend
npx tsc --noEmit
npm run lint
npm run build
```

---

## 4. Security Note (RLS)

With Supabase accessed directly from the browser, **Row Level Security (RLS)** is the security boundary.

> **Current status — IMPORTANT:** Per-user and per-role RLS ownership rules are **REQUIRED BUT NOT YET IMPLEMENTED**. Current database policies allow **public read**. Ownership and role enforcement in RLS policies must be implemented and verified before any real applicant data or authentication flows are shipped.

---

## 5. Design Reference Assets

Local design reference files are stored under `design-reference/` (gitignored so they are not committed):

- `design-reference/dashboard-template/`
- `design-reference/templates/`
- `design-reference/components/`
- `design-reference/icons/` (currently empty)

Do not edit, rename, move, or delete original reference files.

---

## 6. Troubleshooting

- **`/system-status` shows `unavailable` and mentions missing environment variables:**
  - Confirm `frontend/.env.local` exists and sets both `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
  - Restart `npm run dev` after editing `.env.local` (Vite reads env vars on startup).
- **`/system-status` shows `unavailable` even when env vars are set:**
  - Verify `VITE_SUPABASE_URL` is a valid `https://` project URL with no extra path suffix.
  - Verify `VITE_SUPABASE_PUBLISHABLE_KEY` is the project's **publishable** key (not a secret/`service_role` key).
  - Check browser network/console for connectivity issues or paused Supabase projects.
