---
name: Owner Auth Model
description: How business owner authentication works — email-only, no session token
---

Business owner authentication does NOT use session tokens. Identity is stored as:
- `localStorage.user_role` = "business_owner"
- `localStorage.user_email` = owner's email

The `use-auth.ts` hook reads from localStorage. There is no `x-user-token` header or server-side session for owners.

**Why:** The project was built this way from the start. Adding full session tokens would require significant infrastructure changes.

**How to apply:** Any backend route that needs to identify the owner should accept `email` in the request body and validate it by looking up the user in `usersTable`. Do NOT create `requireOwnerAuth` middleware with token-based auth — it won't work with the current frontend.

The admin panel uses a proper session token (`x-admin-token` header) via `adminSessionsTable`.
