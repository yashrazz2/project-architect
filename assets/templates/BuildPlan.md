# Phased Build Plan (`BuildPlan.md`)

Execute strictly one phase at a time. Check off completed tasks before moving to the next phase.

## Phase 1: Project Config, Routing & Database
- [ ] Initialize `.gitignore`, `.env.example`, and hosting routing (`firebase.json` / `vercel.json`)
- [ ] Create database schema, indexes, and RLS / Firestore security rules

## Phase 2: Design Tokens & Shared Shell
- [ ] Build `css/variables.css`, `css/base.css`, and `css/components.css`
- [ ] Build shared navbar, mobile drawer, footer, modal, and `utils/` helpers

## Phase 3: Core Screens & Services
- [ ] Build `js/services/` auth & data modules
- [ ] Implement Public, Guest, and Authenticated User pages with 4-state UI

## Phase 4: Admin, Security Audit & Polish
- [ ] Implement Admin workspace & access guards
- [ ] Run responsive checks (`320px`, `768px`, `1280px`) and security/slop audit