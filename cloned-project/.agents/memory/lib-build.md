---
name: Lib Build Requirement
description: Must build libs before frontend typecheck or get false "missing export" errors
---

When the frontend shows TypeScript errors like "Module '@workspace/api-client-react' has no exported member 'useXxx'" even though the hook exists in the generated file, it means the lib declarations are stale.

**Fix:** Run `pnpm run typecheck:libs` first, then re-run `pnpm --filter @workspace/hasanpur-connect run typecheck`.

**Why:** lib/* packages are composite and emit declarations via `tsc --build`. If declarations aren't built, TypeScript can't see the exports.
