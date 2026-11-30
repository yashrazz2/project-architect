# project-architect

A planning-first AI agent skill that stops AI tools from jumping into messy, unplanned code—enforcing a 5-question discovery intake, 7 structured blueprint docs in `docs/`, a locked modular folder tree, and `.env.example` / routing setup before any implementation begins.

## Install

    npx skills add yashrazz2/project-architect

Or copy `SKILL.md`, `references/`, `assets/`, and `scripts/` into your local `.claude/skills/project-architect/` directory.

## The 7 Mandatory Blueprints (`docs/`)

| Order | File | Purpose |
| :--- | :--- | :--- |
| 1 | `PRD.md` | Core problem, user roles, MVP scope & non-goals |
| 2 | `TRD.md` | Stack, hosting/routing config, `.env.example` & locked file tree |
| 3 | `AppFlow.md` | Entry points, role journeys & error transitions |
| 4 | `Screens.md` | Total screen count, access tiers, layout zones & 4-state UI |
| 5 | `BackendSchema.md` | Tables/collections, relations, indexes & RLS/security rules |
| 6 | `DesignBrief.md` | 60-30-10 palette, typography, SVG icons & breakpoints |
| 7 | `BuildPlan.md` | Phased batch checklist (`Config/DB -> Shell -> Pages -> Audit`) |

## Validate Blueprints

    node scripts/check-docs.mjs ./docs

## Structure

    project-architect/
    ├── SKILL.md
    ├── README.md
    ├── LICENSE
    ├── .gitignore
    ├── assets/
    │   └── templates/
    │       ├── PRD.md
    │       ├── TRD.md
    │       ├── AppFlow.md
    │       ├── Screens.md
    │       ├── BackendSchema.md
    │       ├── DesignBrief.md
    │       └── BuildPlan.md
    ├── references/
    │   ├── planning-workflow.md
    │   └── project-structure.md
    └── scripts/
        └── check-docs.mjs

## License

MIT — built by [@yashrazz.dev](https://yashrazz-dev.web.app)