# Application Flow (`AppFlow.md`)

## 1. Entry Points
- Primary landing route (`/`)
- Direct deep links / auth redirects

## 2. Role-Based User Journeys
### Guest / Unauthenticated Flow
1. Lands on `/` -> browses public content -> clicks primary CTA -> signs up or checks out.

### Authenticated User Flow
1. Logs in -> redirected to `/dashboard` or `/profile` -> performs core action -> sees confirmation.

### Admin Flow
1. Signs in with admin role -> accesses `/admin` (returns `404`/`403` for non-admins) -> manages records -> logs/updates status.

## 3. Edge & Error Transitions
- Unauthenticated access to protected route -> redirect to `/login`
- Expired session -> clear local state + prompt re-auth
- Unknown route -> render custom `404` page with link home