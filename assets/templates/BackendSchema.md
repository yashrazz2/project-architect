# Backend & Database Schema (`BackendSchema.md`)

## 1. Database Engine
- **Provider:** (PostgreSQL / Supabase, Cloud Firestore, or MongoDB)

## 2. Tables / Collections
### `users` / `profiles`
| Column / Field | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | Primary Key | Links to Auth UID |
| `email` | `text` | `UNIQUE NOT NULL` | |
| `role` | `text` | `DEFAULT 'user'` | `'user'` or `'admin'` |
| `created_at` | `timestamptz` | `DEFAULT now()` | |

*(Repeat table/collection blocks for every entity, listing Foreign Keys and Indexes.)*

## 3. Security Rules & RLS Policies
- **Public / `anon`:** `SELECT`-only on public catalog/content tables; zero write access.
- **Authenticated User:** Read/write strictly where `auth.uid() == user_id`.
- **Admin:** Verified via server middleware, custom claims, or admin allowlist.
- **Atomic RPCs / Server Transactions:** List any multi-step operations (e.g., order creation with idempotency key).