# Adventra Platform

Unified monorepo for the Adventra adventure-travel product:

| App | Path | Role | Dev port |
|-----|------|------|----------|
| **Web** | `apps/web` | Consumer-facing experience (trips, booking, circles, communities) | `3000` |
| **Dashboard** | `apps/dashboard` | Organizer/admin control layer (trips, bookings, customers, analytics) | `3001` |

Merged from:

- [adventrawebapp](https://github.com/hustronix35-prog/adventrawebapp)
- [adventradashboard](https://github.com/hustronix35-prog/adventradashboard)

## Stack

- Next.js (App Router) + React 19
- Prisma + PostgreSQL
- NextAuth
- Tailwind CSS

Both apps share a similar Prisma domain model (users, trips, bookings, circles, messages, reviews). Point them at the same `DATABASE_URL` when you want one shared database.

## Quick start

```bash
npm install
cp apps/web/.env.example apps/web/.env
cp apps/dashboard/.env.example apps/dashboard/.env
npm run db:generate
npm run dev:web
npm run dev:dashboard
```

### Database notes

- **Web** uses the default `@prisma/client` output.
- **Dashboard** generates to `apps/dashboard/src/generated/client_v2` (see its `schema.prisma`). Run `prisma generate` (or `npm run db:generate`) before building/running the dashboard.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev:web` | Start consumer web on port 3000 |
| `npm run dev:dashboard` | Start dashboard on port 3001 |
| `npm run build:web` | Production build for web |
| `npm run build:dashboard` | Production build for dashboard |
| `npm run db:generate` | `prisma generate` in both apps |
| `npm run lint` | Lint all workspaces |

## Deploy

Each app can be deployed independently (e.g. Vercel) with root directory set to `apps/web` or `apps/dashboard`. See `apps/dashboard/DEPLOYMENT.md` for dashboard-specific notes.
