# Locked Modular Project Structure

Never dump CSS, JS, or pages into random directories. Lock the exact tree in `TRD.md` before Phase 1 begins:

    ├── .gitignore                 # Must ignore .env, node_modules/, dist/, OS junk
    ├── .env.example               # All required env keys with blank values (zero real secrets)
    ├── firebase.json              # Clean URLs, rewrites & security headers (if Firebase Hosting)
    ├── docs/
    │   ├── PRD.md
    │   ├── TRD.md
    │   ├── AppFlow.md
    │   ├── Screens.md
    │   ├── BackendSchema.md
    │   ├── DesignBrief.md
    │   └── BuildPlan.md
    ├── public/                    # Or src/ for framework apps
    │   ├── css/
    │   │   ├── variables.css      # 60-30-10 design tokens (Light & Dark)
    │   │   ├── base.css           # Reset, typography, layout containers
    │   │   ├── components.css     # Buttons, cards, modals, forms, 4-state UI
    │   │   └── pages/             # Per-page stylesheets
    │   ├── js/
    │   │   ├── services/          # API, auth, Supabase/Firebase clients
    │   │   ├── components/        # Reusable navbar, drawer, modal, toast logic
    │   │   ├── utils/             # Formatters, validators, escapeHTML, debounce
    │   │   └── pages/             # Per-page entry scripts
    │   ├── pages/                 # Clean-URL HTML views (index, login, dashboard, 404...)
    │   └── assets/
    │       ├── icons/             # SVG / Lottie micro-icons
    │       └── images/            # Optimized WebP / PNG media
    ├── supabase/                  # Only if using Supabase: schema.sql, rls.sql, seed.sql
    ├── firestore.rules            # Only if using Firebase Firestore (+ storage.rules)
    └── server/                    # Only if using a custom Node/Express/FastAPI backend
        ├── routes/
        ├── middleware/
        ├── validators/
        └── index.js