# Changelog

All notable changes are recorded here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versioning: SemVer.

## [0.1.0] - 2026-11-06 - Phase 1: Foundation

### Added

- Documentation baseline: requirements (traceable FR/NFR IDs), architecture with 13 key decisions, 30 use cases, use case/activity/sequence/component/deployment/end-to-end diagrams (Mermaid), workflow and state machines, AI design, security design, database design, API reference, user guide, and implementation plan.
- npm-workspaces monorepo (`shared`, `automation-engine`, `backend`, `frontend`) with strict TypeScript 6, ESLint 10, Prettier and Vitest 5 projects.
- `@aipa/shared` contracts: closed action vocabulary, locator descriptors with the mandated priority, normalised test case format, execution plan, RBAC matrix, and placeholders.
- `@aipa/engine`: redacting structured logger and error hierarchy.
- `@aipa/backend`: configuration validation, SQLite/PostgreSQL support with the full core schema, secret vault, authentication (JWT, cookie with CSRF header, lockout, revocation), RBAC, audit log, and Users/Projects/Environments API.
- `@aipa/frontend`: login, projects, project creation, website configuration and users pages.
- Scripts: `verify`, `test:consumers` (JS and TS consumer check) and `secrets:generate`.
