# Planning Workflow & Blueprint Order

Execute these steps in strict order for every new project:

## Step 1: 5-Question Discovery Intake & Requirement Lock
If the user's initial prompt leaves any of these 5 areas unclear, ask concisely before drafting `docs/` (never silently guess high-impact choices like database, auth, or framework):
1. **Core Goal, Platform & Roles:** What problem does this solve, is it mobile-first or desktop-first, and who uses it (Guest, User, Admin)?
2. **Stack & Hosting:** Static HTML/CSS/JS, Next.js, or Mobile (Expo)? Hosting on Firebase, Vercel, or Render?
3. **Database, Auth & Payments:** Supabase (PostgreSQL + RLS), Firebase (Auth + Firestore), or custom Node/Express? Email/Google OAuth? Razorpay, Stripe, UPI, or none?
4. **MVP vs. V2 Scope:** Which features ship in v1, and what stays out of scope for now?
5. **Brand & Constraints:** Light or Dark default, primary colors, typography, or budget/free-tier constraints?

Before writing `docs/`, briefly restate the locked requirements, platform target, and MVP scope so misunderstandings are caught before any code is written.

## Step 2: Blueprint Reading & Authoring Order
1. `docs/PRD.md` — Problem, target users, MVP scope, non-goals, and success criteria.
2. `docs/TRD.md` — Tech stack, APIs, auth/security architecture, `.env.example` variables, routing config, and locked file tree.
3. `docs/AppFlow.md` — Entry points, role-based user journeys, and state transitions.
4. `docs/Screens.md` — Exact total screen count, access-tier grouping, visual layout zones, and 4-state UI per screen.
5. `docs/BackendSchema.md` — Tables/collections, foreign keys, indexes, UTC timestamps, pagination, atomic RPCs, and RLS / Security Rules.
6. `docs/DesignBrief.md` — 60-30-10 color tokens, typography, spacing, SVG/Lottie icon plan, and mobile/tablet breakpoints.
7. `docs/BuildPlan.md` — Phased batch roadmap (Phase 1: Config/DB -> Phase 2: Tokens/Shell -> Phase 3: Pages/Services -> Phase 4: Admin/Audit) with `[ ]` / `[x]` tracking and a **Decisions & Status Log**.

## Step 3: Sign-Off Gate & Incremental Execution
- Present a short summary of the `docs/` blueprint (screen count, stack, phases) and wait for the user's explicit go-ahead before generating Phase 1 code.
- **No One-Shot Builds:** Build a working skeleton first, then implement one milestone/phase at a time.
- **No Scope Creep or Silent Substitutions:** Never add unrequested features, swap chosen libraries without asking, or silently skip an edge case/state.
- **Long-Session Continuity:** Re-read `docs/BuildPlan.md` (and its Decisions & Status Log) at the start of every session so earlier conventions and decisions are never overwritten or forgotten.