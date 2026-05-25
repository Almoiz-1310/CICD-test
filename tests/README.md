# Fulcrum COE — Test Architecture

Test architecture for the Fulcrum AI Center of Excellence portal, organised
under a single `tests/` root with three layers:

```
tests/
├─ unit/            Vitest + React Testing Library (jsdom)
│  ├─ components/   Pure component rendering & interaction
│  ├─ hooks/        React contexts and server auth helpers
│  └─ utils/        Pure functions in `lib/`
├─ integration/     Vitest — API route handlers with mocked Prisma + auth
└─ e2e/             Playwright — real browser against the running app
```

## Stack

| Layer       | Tooling                                                                  |
| ----------- | ------------------------------------------------------------------------ |
| Unit        | `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` |
| Integration | `vitest` (Node env per file when needed) + module mocks for Prisma/auth  |
| E2E         | `@playwright/test` (already in repo)                                     |

## Scripts

```bash
npm install           # install vitest + RTL the first time
npm test              # run all unit + integration tests once
npm run test:watch    # watch mode
npm run test:unit
npm run test:integration
npm run test:coverage # writes ./coverage/ (already in .gitignore)
npm run test:e2e      # Playwright (requires dev server)
```

E2E auth-required cases are gated behind `PLAYWRIGHT_DEV_AUTH=1` so they only
run when you have a seeded DB and the dev server reachable. Bring those up
with:

```bash
docker compose up -d
npm run db:push && npm run db:seed
npm run dev                     # in another terminal
PLAYWRIGHT_DEV_AUTH=1 npm run test:e2e
```

## File map (reference structure → this repo)

The reference structure provided as the standard maps to project-specific
files as follows:

| Reference file                    | This repo                         | Why                                                                                  |
| --------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------ |
| `unit/components/Button.test.tsx` | `unit/components/Button.test.tsx` | Covers the only login button surfaces (`LoginOktaButton`, dev form)                  |
| `unit/components/Navbar.test.tsx` | `unit/components/Navbar.test.tsx` | Covers `PortalShell` — the global app bar / nav                                      |
| `unit/hooks/useAuth.test.ts`      | `unit/hooks/useAuth.test.ts`      | The portal's auth lives in server helpers; this pins their contract                  |
| `unit/utils/formatDate.test.ts`   | `unit/utils/formatDate.test.ts`   | `lib/format.ts`                                                                      |
| `integration/auth.test.ts`        | `integration/auth.test.ts`        | Auth gates on `/api/health`, `/api/assets`, `/api/reviews`, `/api/cron/*`            |
| `integration/checkout.test.ts`    | `integration/checkout.test.ts`    | No checkout exists; pins the equivalent **asset submission** transaction             |
| `e2e/login.spec.ts`               | `e2e/login.spec.ts`               | Login + redirect coverage                                                            |
| `e2e/purchase-flow.spec.ts`       | `e2e/purchase-flow.spec.ts`       | Pins the asset **submission → review → approval** flow as the equivalent transaction |

Additional project-specific suites:

- `unit/utils/assetStatus.test.ts` — status enum invariants
- `unit/utils/assetTypes.test.ts` — V1 asset type list
- `unit/utils/roles.test.ts` — `hasRole` helper
- `unit/utils/mermaid.test.ts` — n8n JSON → Mermaid conversion
- `unit/components/StatusBadge.test.tsx` — every `AssetStatus` renders
- `unit/components/AssetTable.test.tsx` — table empty state + retroactive marker + Tool column
- `unit/hooks/useActionFeedback.test.tsx` — toast context provider
- `integration/review.test.ts` — `/api/reviews/[id]/approve` and `/reject`
- `integration/kpi.test.ts` — KPI aggregation maths

## Mocking conventions

- `@/lib/db` (Prisma) — always mocked in unit/integration. The real client is
  only exercised in E2E.
- `@/lib/auth` — mocked at the module boundary so route handlers can be tested
  without a live Auth.js runtime.
- `next-auth/react` — mocked for any client component using `signIn` / `signOut`.
- `next/navigation` — mocked with stub `useRouter` / `usePathname` for client
  components rendered through RTL.

## Adding a new test

1. Pick the layer:
   - Pure logic → `tests/unit/utils`
   - React surface → `tests/unit/components` or `tests/unit/hooks`
   - HTTP handler / DB integration → `tests/integration`
   - Browser-level user journey → `tests/e2e`
2. Reuse the mock patterns above; don't import `@/lib/db` without mocking it.
3. Keep file names colocated with the unit-under-test (`Foo.test.tsx` next to
   `Foo.tsx` in folder structure, even if not in the same directory).
