# CyberGuard AI

**Real-time threat detection and response dashboard.** CyberGuard AI brings security alerts, incidents, threat analytics and response playbooks into one console, with a tamper-evident blockchain-style audit log of every action.

## Features

| Page | What it does |
|---|---|
| **Overview** | KPI cards, live activity feed and alert summary |
| **Real-Time Alerts** | Stream of alerts, filterable by severity (critical → low) and status |
| **Threat Analytics** | Charts of attack types, trends and sources (Recharts) |
| **Incident Reports** | Create, triage and track incidents through to resolution |
| **Playbooks** | Reusable response playbooks and a record of every execution |
| **Blockchain Logs** | Hash-chained audit trail of security events |
| **Settings** | Profile, roles and preferences |

Users sign in with Supabase Auth, and access to each table is protected by row-level security with role-based permissions (`user_roles`).

## Tech stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Recharts, TanStack Query
- **Backend:** Supabase (PostgreSQL, Auth, row-level security)

## Data model

`alerts` · `incidents` · `playbooks` · `playbook_executions` · `blockchain_logs` · `profiles` · `user_roles`. The SQL is in [`supabase/migrations`](supabase/migrations).

## Getting started

```bash
npm install
npm run dev          # http://localhost:8080
```

To use your own backend, create a Supabase project, run the SQL in `supabase/migrations`, and set these in `.env`:

```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
| `npm test` | Jest tests |
