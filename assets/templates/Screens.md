# Screen Inventory & Layout Specification (`Screens.md`)

## 1. Screen Count Summary
- **Total Screens:** `X`
- **Public / Unauthenticated:** `X` (e.g., `index`, `about`, `login`)
- **Guest:** `X` (e.g., `cart`, `track-order`)
- **Authenticated User:** `X` (e.g., `dashboard`, `profile`, `orders`)
- **Admin:** `X` (e.g., `admin`)
- **Error / Fallback:** `X` (`404`, `403`)

## 2. Screen-by-Screen Breakdown

### `/` — Home (`Public`)
- **Purpose:**
- **Layout Zones:** Sticky navbar -> Hero section -> Core content grid -> Footer.
- **Key Components:** Nav drawer, primary CTA, feature/catalog cards.
- **Required States:** `loading` (skeletons), `empty`, `error` (retry), `success`.

### `/login` — Sign In / Sign Up (`Unauthenticated`)
- **Purpose:**
- **Layout Zones:** Centered auth card with explicit `<label for>` inputs.
- **Required States:** `idle`, `submitting` (button locked), `inline validation error`, `redirect on success`.

### `/dashboard` — User Workspace (`Authenticated User`)
- **Purpose:**
- **Layout Zones:** Sidebar/topbar -> summary metrics -> main data table/list.
- **Required States:** `loading`, `empty` (with primary action), `error`, `success`.

### `/admin` — Management Console (`Admin Only`)
- **Purpose:**
- **Access Guard:** Redirect or render `404` if user is not an authorized admin.
- **Layout Zones:** Admin navigation -> filters -> CRUD table -> modal editor.

### `/404` — Not Found (`Error / Fallback`)
- **Purpose:** Clean recovery page with navigation back to `/`.