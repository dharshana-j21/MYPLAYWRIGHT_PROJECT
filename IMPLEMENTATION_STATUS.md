# Implementation Status

Last updated: 2026-11-06. A phase is **Complete** only after every exit criterion in `docs/IMPLEMENTATION_PLAN.md` has been run and passed.

| Phase                    | Status       | Evidence                                                                                                                |
| ------------------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Documentation baseline   | **Complete** | `docs/` (requirements, architecture, 30 use cases, 6 diagram types, workflow, API, DB, AI design, security, user guide) |
| 1. Foundation            | **Complete** | See the verification log below                                                                                          |
| 2. Test case management  | Not started  | –                                                                                                                       |
| 3. Website intelligence  | Not started  | –                                                                                                                       |
| 4. AI integration        | In progress  | AI Test Builder: see `docs/AI_TEST_BUILDER.md`. Tested with a scripted model; not yet run against the live Claude API   |
| 5. Automation engine     | Not started  | –                                                                                                                       |
| 6. Reporting and defects | Not started  | –                                                                                                                       |
| 7. Advanced features     | Not started  | –                                                                                                                       |

## Phase 1 verification log (2026-11-06, Node 24.22.2, Linux x64)

| Exit criterion                                                                        | Result                                                                                                                                 |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `npm install`                                                                         | ✅                                                                                                                                     |
| `npm run build` (shared → engine → backend → frontend)                                | ✅                                                                                                                                     |
| `npm run lint` (ESLint, 60 files)                                                     | ✅ 0 problems                                                                                                                          |
| `npm run format:check`                                                                | ✅                                                                                                                                     |
| `npm test`                                                                            | ✅ 70 tests, 6 files: shared 28, engine 6, backend 32, frontend 4                                                                      |
| Backend starts against SQLite (production mode, built output)                         | ✅ migrations applied, admin bootstrapped, health OK, login, project create, SPA served, security headers present, no password in logs |
| API suite: auth, lockout, CSRF, token revocation, RBAC, projects, environments, audit | ✅ (in `npm test`)                                                                                                                     |
| `npm run test:consumers`: JS (plain Node) and TS (tsc + tsx) consumers                | ✅                                                                                                                                     |

### Not yet verified in Phase 1

- **Windows**: paths are resolved with `node:path`, and scripts use Node instead of shell syntax, but nothing has been run on Windows yet.
- **PostgreSQL**: configuration validation for `DB_CLIENT=pg` is tested. Migrations and the API have only been run on SQLite. A PostgreSQL CI job is planned with the Phase 7 deployment work.

## Phase 1 delivered components

- `@aipa/shared`: enums (statuses, 8 failure categories, roles, locator priority), RBAC matrix, `NormalizedTestCase`, `LocatorDescriptor`, `ElementTarget`, closed `ActionStep` vocabulary (37 actions and assertions), `ExecutionPlan`, project/environment/user input schemas, placeholder resolver (`{{secret|data|var|env:name}}`).
- `@aipa/engine`: redacting winston logger (key-based and value-based, plus JWT/Bearer/API-key patterns), `SecretRegistry`, typed error hierarchy.
- `@aipa/backend`: validated layered configuration, Knex DB layer (SQLite/PostgreSQL) with the full core schema (26 tables), AES-256-GCM `SecretVault` with AAD and key rotation, JWT and bcrypt auth with lockout and revocation, cookie and bearer sessions with CSRF header, RBAC middleware, zod validation, audit log, Users/Projects/Environments API, health endpoint, DB CLI, graceful shutdown, static SPA hosting.
- `@aipa/frontend`: login, project list/search/pagination, create project (with authorisation attestation and environment kind), website configuration (environments and network policy), users and roles, responsive layout with light and dark themes, and navigation for all 15 dashboard areas (undelivered areas disabled and labelled with their phase).

## Known issues / decisions

- `npm audit` reports moderate advisories in transitive dependencies of the **dev-only** lint toolchain (`typescript-eslint` internals). No runtime dependency is affected. Revisit when typescript-eslint publishes a fix.
- TypeScript pinned to 6.0.x because typescript-eslint does not yet support TypeScript 7.
