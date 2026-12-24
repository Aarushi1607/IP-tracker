# IPTrack Frontend (Vite + React + TypeScript + Supabase)

Applicant dashboard frontend built with Vite, React, TypeScript (strict), Tailwind CSS v4, React Router, `@fontsource-variable/inter`, and `@supabase/supabase-js`.

## Scripts

```bash
npm install
npm run dev       # Dev server on http://localhost:5173
npm run build     # Type check + production build in dist/
npm run preview   # Preview production build on http://localhost:4173
npm run lint      # ESLint check
```

## Environment

Copy `.env.example` to `.env.local` and enter your Supabase project URL and **publishable** key:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Never put a secret or `service_role` key in frontend environment files or source code. All real `.env` files are gitignored.
