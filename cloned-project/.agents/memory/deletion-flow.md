---
name: Deletion Approval Flow
description: How listing and account deletion requests work through admin approval
---

Two new tables: `deletion_requests` and `admin_notifications`.

Flow:
1. Owner submits POST `/api/deletion-requests` with `{ type: "account"|"listing", email, businessId?, reason? }`
2. This creates a `deletion_requests` record (status=pending) and an `admin_notifications` record
3. Admin sees pending requests in the Notifications tab (with unread badge count in tab)
4. Admin approves/rejects via PATCH `/api/deletion-requests/:id/review`
5. On approval: account deletion = marks user `isDeleted=true` + rejects their businesses; listing deletion = marks business status=rejected

**Why:** Direct deletion was too destructive. User requested approval flow for admin oversight.

**How to apply:** Owner Dashboard "Account" tab has the deletion request UI. Admin "Notifications" tab handles review with Approve/Reject buttons and optional admin notes.
