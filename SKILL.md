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

1. **Zero Implementation Code Before Blueprint Approval:** Never write HTML, CSS, JS, SQL, or backend routes until `docs/` is drafted, reviewed, and approved by the user.
2. **5-Question Discovery Intake First:** Before writing `docs/`, check what is missing and ask at most 5 focused questions covering: (a) core goal & user roles, (b) stack & hosting, (c) auth & payment methods, (d) v1 MVP vs. v2 out-of-scope, and (e) brand colors or hard constraints. Follow `references/planning-workflow.md`.
3. **Halt & Ask Instead of Guessing:** Whenever a business rule, pricing model, auth flow, or API contract is ambiguous, stop and ask the user. Never invent fake company names, fake reviews, placeholder stats, or unverified features.
4. **Seven Mandatory Blueprint Docs:** Author `docs/` in exact order using the templates in `assets/templates/`:
   - `PRD.md` -> `TRD.md` -> `AppFlow.md` -> `Screens.md` -> `BackendSchema.md` -> `DesignBrief.md` -> `BuildPlan.md`
5. **Strict Screen Accounting:** In `Screens.md`, declare the exact **total screen count**, group every screen by **access tier** (Public/Unauthenticated, Guest, Authenticated User, Admin, Error/Fallback), and specify each screen's layout zones and 4 UI states (`loading`, `empty`, `error`, `success`).
6. **Lock Folder Tree, `.env.example` & Routing Early:** Enforce the modular directory layout in `references/project-structure.md` (`css/`, `js/services/`, `js/components/`, `js/utils/`, `js/pages/`, `pages/`, `assets/`, plus `supabase/`, `firebase/`, or `server/` when used), along with `.env.example`, `.gitignore`, and clean-URL routing (`firebase.json` / `vercel.json`) in Phase 1 of `BuildPlan.md`.
7. **Validate Before Coding:** Run `node scripts/check-docs.mjs ./docs` to verify all 7 blueprints exist with zero `[TBD]` placeholders left behind.