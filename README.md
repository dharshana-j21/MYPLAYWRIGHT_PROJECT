# AI Playwright Automation

A generic, AI-assisted web test automation platform. You give it a **website URL** and **manual test cases** (typed, pasted, or imported from Excel, CSV, PDF, Word or screenshots). It understands the site, converts each manual step into a validated plan of Playwright actions, runs it, judges the expected results, separates real application defects from automation problems, and produces reports.

No per-site Playwright scripts: the same engine works for any website you are authorised to test.

> **Status:** Phase 1 (Foundation) is complete and verified. Phases 2–7 are planned. See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for exactly what works today.

## Repository layout

| Path                 | Package          | What it contains                                                                                                  |
| -------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| `shared/`            | `@aipa/shared`   | Domain types and zod schemas: test case format, closed action vocabulary, locators, RBAC matrix                   |
| `automation-engine/` | `@aipa/engine`   | Parsers, AI layer, Playwright execution engine and reporters (Phase 1: logger, redaction and the error hierarchy) |
| `backend/`           | `@aipa/backend`  | Express REST API, auth/RBAC, persistence (SQLite/PostgreSQL), secret vault                                        |
| `frontend/`          | `@aipa/frontend` | React dashboard                                                                                                   |
| `config/`            | –                | `default.json` plus per-environment overrides                                                                     |
| `docs/`              | –                | Requirements, architecture, use cases, diagrams, API, database, AI design, security                               |
| `examples/`          | –                | JS and TS consumer examples (sample site and test cases arrive in Phases 2–3)                                     |
| `scripts/`           | –                | Cross-platform helper scripts                                                                                     |

## Prerequisites

- **Node.js 22.12+ or 24 LTS** (`node -v`) and npm 10+.
- Linux, macOS or Windows 10/11. No native build tools are needed: `better-sqlite3` ships prebuilt binaries for common platforms.
- PostgreSQL 14+ only if you choose `DB_CLIENT=pg`.

## Setup

### Linux / macOS

```bash
cd ai-playwright-automation
npm install
cp .env.example .env
npm run secrets:generate          # paste the two printed lines into .env
# edit .env: set ADMIN_EMAIL and ADMIN_PASSWORD (≥12 chars, upper, lower, digit)
npm run build
npm start                          # http://127.0.0.1:4000
```

### Windows (PowerShell)

```powershell
cd ai-playwright-automation
npm install
Copy-Item .env.example .env
npm run secrets:generate           # paste the two printed lines into .env
# edit .env: set ADMIN_EMAIL and ADMIN_PASSWORD
npm run build
npm start                           # http://127.0.0.1:4000
```

npm 11 asks before running dependency install scripts. The two this project needs (`better-sqlite3` and `esbuild`) are pre-approved in `package.json` under `allowScripts`.

On first start the server applies database migrations and creates the administrator from `ADMIN_EMAIL`/`ADMIN_PASSWORD`. Alternatively, run `npm run db:seed` to be prompted for them.

### Development mode (hot reload)

Run in two terminals:

```bash
npm run dev:backend     # API on :4000 (tsx watch)
npm run dev:frontend    # UI on http://localhost:5173, proxies /api to :4000
```

Build `shared` and `automation-engine` first (`npm run build`) or after changing them, because the backend and frontend consume their compiled output.

## Commands

| Command                                   | Purpose                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `npm run build`                           | Build all packages (shared → engine → backend → frontend)                 |
| `npm test`                                | Run every unit and integration test (vitest projects for all workspaces)  |
| `npm run test:coverage`                   | Tests with a V8 coverage report                                           |
| `npm run test:consumers`                  | Verify the built packages work from plain JavaScript and from TypeScript  |
| `npm run lint` / `npm run format`         | ESLint / Prettier                                                         |
| `npm run verify`                          | Build, lint, format check, tests and consumer checks: the Phase exit gate |
| `npm run run-tests -- <file> --url <url>` | Run manual test cases with Playwright (see docs/SIMPLE_RUNNER.md)         |
| `npm start`                               | Start the production server (API plus built UI)                           |
| `npm run db:migrate`                      | Apply pending migrations                                                  |
| `npm run db:seed`                         | Create the first administrator                                            |
| `npm run secrets:generate`                | Print new `APP_MASTER_KEY` and `JWT_SECRET` values                        |

## Configuration

Precedence: `config/default.json` < `config/<NODE_ENV>.json` < environment variables (`.env`). Every setting is validated at startup. Invalid configuration stops the process with a list of all problems. See `.env.example` for every variable.

Key settings:

- `APP_MASTER_KEY` (required): encrypts credentials, AI keys and session state at rest. **Back it up; data encrypted with a lost key cannot be recovered.** To rotate it, put the old key in `APP_MASTER_KEY_PREVIOUS`.
- `JWT_SECRET` (required): signs login sessions.
- `DB_CLIENT=sqlite|pg`, `DB_SQLITE_FILE`, `DATABASE_URL`.
- `COOKIE_SECURE=true` is enforced in production (serve over HTTPS).

## Using the engine from code

```js
// JavaScript (ESM)
import { ActionStepSchema } from '@aipa/shared';
import { createLogger } from '@aipa/engine';
```

```ts
// TypeScript, same API with full types
import { ActionStepSchema, type ActionStep } from '@aipa/shared';
```

See `examples/consumers/` for runnable versions.

## Documentation

- [Requirements](docs/REQUIREMENTS.md) · [Architecture](docs/ARCHITECTURE.md) · [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Use cases (UC-001…UC-030)](docs/USE_CASES.md) · [Diagrams](docs/USE_CASE_DIAGRAM.md) · [Workflow](docs/WORKFLOW.md)
- [API](docs/API_DOCUMENTATION.md) · [Database](docs/DATABASE_DESIGN.md) · [AI design](docs/AI_DESIGN.md) · [Security](docs/SECURITY.md)
- [Simple runner](docs/SIMPLE_RUNNER.md) · [User guide](docs/USER_GUIDE.md) · [Changelog](CHANGELOG.md) · [Status](IMPLEMENTATION_STATUS.md)

## Responsible use

Only test websites you own or are explicitly authorised to test. Project creation requires you to confirm this. CAPTCHA and MFA are never bypassed: they are handled through a user-assisted pause.
