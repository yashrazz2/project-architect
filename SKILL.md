---
name: project-architect
description: Planning-first software architecture skill that enforces a 5-question discovery intake, generates 7 structured blueprint docs (PRD, TRD, AppFlow, Screens, BackendSchema, DesignBrief, BuildPlan), locks a modular folder tree, and defines .env and routing configs before any implementation code is written. Use whenever starting a new web, mobile, or full-stack project, planning features, or structuring docs/.
---
# project-architect

A planning-first architecture guardrail that prevents AI coding agents from jumping straight into chaotic, unorganized code before locking requirements, screens, database rules, and file structure.

## When to Use

- Starting any new website, web app, mobile app, API, or full-stack project.
- Turning a rough idea into an executable `docs/` blueprint before writing code.
- Auditing an existing project's documentation, screen inventory, or folder structure.

## Core Rules

1. **Zero Implementation Code Before Blueprint Approval:** Never write HTML, CSS, JS, SQL, or backend routes until `docs/` is drafted, reviewed, and approved by the user. Never build everything in one giant shot—ship a working skeleton first, then phase by phase.
2. **5-Question Discovery Intake & Requirement Lock:** Before writing `docs/`, ask at most 5 focused questions covering: (a) core goal, platform & roles, (b) stack & hosting, (c) auth & payment methods, (d) v1 MVP vs. v2 scope, and (e) brand colors or hard constraints. Briefly restate the locked requirements before drafting. Follow `references/planning-workflow.md`.
3. **Halt & Ask Instead of Guessing or Scope Creeping:** Whenever a business rule, stack choice, pricing model, auth flow, or API contract is ambiguous, stop and ask. Never add unrequested features, silently swap libraries, or invent fake company names, reviews, stats, or features.
4. **Seven Mandatory Blueprint Docs:** Author `docs/` in exact order using the templates in `assets/templates/`:
   - `PRD.md` -> `TRD.md` -> `AppFlow.md` -> `Screens.md` -> `BackendSchema.md` -> `DesignBrief.md` -> `BuildPlan.md`
5. **Strict Screen Accounting & Decisions Log:** In `Screens.md`, declare the exact **total screen count**, group every screen by **access tier** (Public/Unauthenticated, Guest, Authenticated User, Admin, Error/Fallback), and specify each screen's layout zones and 4 UI states (`loading`, `empty`, `error`, `success`). Maintain a **Decisions & Status Log** in `BuildPlan.md` across sessions.
6. **Lock Folder Tree, `.env.example`, Migrations & Routing Early:** Enforce the modular directory layout in `references/project-structure.md`, separate dev/staging/prod environments, track DB migrations/indexes/UTC timestamps, and configure `.env.example`, `.gitignore`, and clean-URL routing in Phase 1.
7. **Validate Before Coding:** Run `node scripts/check-docs.js ./docs` to verify all 7 blueprints exist with zero `[TBD]` placeholders left behind.