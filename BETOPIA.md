# Dhaka Go — Project Memory

## Workspace Layout
```
dhaka-go/
├── apps/
│   ├── web/          → Next.js frontend (complete)
│   └── api/          → Express + Prisma + PostgreSQL backend (new)
├── packages/
│   └── shared/       → Shared TypeScript types & constants
├── infra/
│   └── docker-compose.yml  → PostgreSQL 16 + Redis 7
├── plan.md           → Full product blueprint
└── package.json      → Turborepo workspace root
```

## Commands
- `npm install` at root — installs all workspace deps
- `npm run dev` — runs turbo dev
- API only: `DATABASE_URL=... npx tsx apps/api/src/index.ts`
- Migrations: `DATABASE_URL=... npx prisma migrate dev --schema=apps/api/prisma/schema.prisma`
- Seed DB: `DATABASE_URL=... npx tsx apps/api/prisma/seed.ts`
- Typecheck: `npx tsc --noEmit -p apps/api/tsconfig.json`
- Prisma studio: `DATABASE_URL=... npx prisma studio --schema=apps/api/prisma/schema.prisma`

## Docker
- `docker compose -f infra/docker-compose.yml up -d postgres redis`
- Creates `dhakago-db` (postgres:16) and `dhakago-redis` (redis:7)

## API Endpoints (localhost:3001)
- Health: `GET /health`, `GET /health/ping`
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me`
- Routes: `POST /routes/search`, `GET /routes/history`, `POST /routes/save`
- Users: `GET /users/profile`, `PUT /users/profile`, `GET|POST|PUT|DELETE /users/locations`
- Subscriptions: `GET /subscriptions/plans`, `GET /subscriptions/current`, `POST /subscriptions/checkout`, `POST /subscriptions/confirm`, `POST /subscriptions/cancel`, `GET /subscriptions/payments`
- Admin: `GET /admin/stats`, `GET /admin/users`, `GET /admin/routes/top`, `GET /admin/alerts`, `GET /admin/subscriptions`
- Auth: JWT Bearer token. Admin routes require `isAdmin: true`.

## Seed Credentials
- Admin: `admin@dhakago.com` / `admin123`
- Demo: `demo@dhakago.com` / `demo123`

## Conventions
- TypeScript strict mode everywhere
- `packages/shared` consumed by both frontend and backend
- Zod validation on all API inputs
- Prisma ORM with PostgreSQL
- Monorepo via Turborepo
- `DATABASE_URL` env var required for Prisma commands
- API code structure: routes → middleware → services → utils