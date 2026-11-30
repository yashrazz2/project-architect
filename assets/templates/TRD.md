# Technical Requirements Document (TRD)

## 1. Tech Stack & Hosting
- **Frontend:**
- **Backend / API:**
- **Database & Storage:**
- **Authentication:**
- **Payments / External Integrations:**
- **Hosting & Clean-URL Routing Config:** (`firebase.json` / `vercel.json`)

## 2. Locked Directory Structure
List the exact modular file tree (`css/`, `js/services/`, `js/components/`, `js/utils/`, `js/pages/`, `pages/`, `assets/`, plus `supabase/`, `firebase/`, or `server/` if used).

## 3. `.env.example` Contract
    PORT=3000
    SUPABASE_URL=
    SUPABASE_ANON_KEY=
    # Add all required environment keys with blank values only

## 4. Security & Performance Guardrails
- Input validation (`zod` / server-side checks)
- XSS prevention (`textContent` / `escapeHTML`)
- Auth token verification & CORS origin allowlist
- Rate limiting & `.env` ignored in `.gitignore`