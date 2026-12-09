# Site Kill-Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a second ON/OFF switch to the hidden studio panel. When the website switch is OFF, every public page responds with a 307 redirect to `https://vivalabeautywax.glossgenius.com/`, while the hidden panel and its APIs stay reachable.

**Architecture:** Extend the existing `ads_settings` singleton row and the local file fallback with `site_enabled` / `site_updated_at`. Add one authenticated admin API for the site switch. The public `(main)` layout and the `not-found` page read the site state at request time and call Next's `redirect()` when the site is OFF and the database is reachable (fail-open on database errors). The admin panel gets a second `role="switch"` control.

**Tech Stack:** Next.js 15 App Router, TypeScript, Neon Postgres (`@neondatabase/serverless`), Playwright.

**Spec:** The short design approved in conversation (2026-12-09). No separate spec file.

## Global Constraints

- Work directly on `main`; never create a branch or worktree.
- Do not push unless the user asks.
- Site redirect URL is exactly `https://vivalabeautywax.glossgenius.com/`.
- Redirect is temporary (Next `redirect()` → 307), never permanent.
- The hidden panel `/studio-control-7f3c9a2b` and all `/api/*` routes must remain accessible when the site is OFF.
- If the database is unavailable, keep the public site UP (fail-open) and show “unavailable” in the panel.
- The ads switch and the site switch are independent.
- Do not change the public `/api/ads/state` contract (`{ enabled }` only).

## Review Focus

- Site OFF and DB reachable → `/` and unknown paths return 307 with `Location` = GlossGenius, panel returns 200.
- Site ON → `/` returns 200 (no redirect).
- DB unreachable → no redirect; panel shows website status unavailable.
- Site OFF → the redirect fires before ads/GA render.
- Toggling OFF/ON persists in Neon and in the local file.
- Existing ads behavior and admin exclusion continue to work with two switches on the panel.

---

### Task 1: Store and config

**Files:**
- Modify: `src/lib/ads-config.ts`
- Modify: `src/lib/ads-store.ts`

**Interfaces:**
- Produces: `GLOSSSGENIUS_URL` from `@/lib/ads-config`.
- Produces: `type SiteState = { enabled: boolean; updatedAt: string | null }`.
- Produces: `type SiteStateResult = { state: SiteState; available: boolean }`.
- Produces: `getSiteStateResult(): Promise<SiteStateResult>`.
- Produces: `setSiteState(enabled: boolean): Promise<SiteState>`.
- Existing `AdsState`, `getAdsStateResult`, `setAdsState` keep their signatures.

- [ ] **Step 1: Add the URL constant**

In `src/lib/ads-config.ts`:

```ts
export const GLOSSSGENIUS_URL = 'https://vivalabeautywax.glossgenius.com/';
```

- [ ] **Step 2: Extend the file state**

Add `FileState` with `enabled`, `updatedAt`, `siteEnabled`, `siteUpdatedAt`. Defaults: ads OFF, site ON. A legacy file missing `siteEnabled` is read as site ON. Add `updateFileState(patch)` that merges and sets the matching timestamp.

- [ ] **Step 3: Extend the database table**

In `ensureTable`, add the columns to `CREATE TABLE IF NOT EXISTS` and add idempotent `ALTER TABLE ads_settings ADD COLUMN IF NOT EXISTS` statements for `site_enabled boolean NOT NULL DEFAULT true` and `site_updated_at timestamptz NOT NULL DEFAULT now()`.

- [ ] **Step 4: Implement site read/write**

- `getSiteStateResult`: file fallback returns `siteEnabled/siteUpdatedAt`; DB reads `SELECT site_enabled, site_updated_at`; on error return `{ state: { enabled: true, updatedAt: null }, available: false }`.
- `setSiteState`: file fallback merges `siteEnabled`; DB upserts `INSERT ... (id, enabled, site_enabled, site_updated_at) VALUES (1, false, ${enabled}, now()) ON CONFLICT (id) DO UPDATE SET site_enabled = EXCLUDED.site_enabled, site_updated_at = now() RETURNING site_enabled, site_updated_at`.
- Reuse the existing 5-second `AbortSignal.timeout`.

- [ ] **Step 5: Verify**

Run: `npm run typecheck`
Expected: exit 0.

---

### Task 2: Site admin API

**Files:**
- Create: `src/app/api/admin/site/state/route.ts`
- Test: `tests/ads-site.spec.ts` (first two tests only)

**Interfaces:**
- Consumes: `verifyAdsSession` from `@/lib/ads-auth`, `getSiteStateResult`, `setSiteState` from `@/lib/ads-store`.
- Produces: `GET /api/admin/site/state` → `{ enabled, updatedAt }` or 401/503; `POST /api/admin/site/state` → same, 401/400/500.

- [ ] **Step 1: Write the failing API tests**

In `tests/ads-site.spec.ts`:

1. `GET`/`POST /api/admin/site/state` without a session → 401.
2. Login, `POST { enabled: false }` → 200; `GET` → `{ enabled: false, updatedAt: <string> }`; `GET /` with `maxRedirects: 0` → 307/308 and `Location` containing `vivalabeautywax.glossgenius.com`; `GET /studio-control-7f3c9a2b` → 200; `POST { enabled: true }` → 200; `GET /` → 200.

Use `ADMIN_ADS_PASSWORD = 'test-admin-password'`, unique `x-forwarded-for`, and `fs.rmSync('.data/test-ads-state.json', { force: true })` in `beforeEach`.

- [ ] **Step 2: Run and confirm failure**

Run: `npm run test:e2e -- tests/ads-site.spec.ts`
Expected: FAIL with 404 on `/api/admin/site/state` and no redirect.

- [ ] **Step 3: Implement the route**

`runtime = 'nodejs'`, `dynamic = 'force-dynamic'`. GET: auth → `getSiteStateResult`; unavailable → 503 `{ error: 'Site state unavailable' }`; else the state. POST: auth; body must contain boolean `enabled` else 400; `setSiteState`; 500 on failure. All responses `Cache-Control: no-store, max-age=0, must-revalidate`.

- [ ] **Step 4: Run and confirm pass**

Run: `npm run test:e2e -- tests/ads-site.spec.ts`
Expected: 2 passed (the redirect test may still fail until Task 4 — if so, keep only the API assertions in this task and move the redirect assertions to Task 4).

---

### Task 3: Admin panel second switch

**Files:**
- Modify: `src/app/studio-control-7f3c9a2b/page.tsx`
- Modify: `src/app/studio-control-7f3c9a2b/AdsAdminPanel.tsx`
- Modify: `src/app/studio-control-7f3c9a2b/ads-admin.module.css`
- Modify: `tests/ads-admin-ui.spec.ts`

**Interfaces:**
- `AdsAdminPanel` props become `{ initialAds: AdsState; adsAvailable: boolean; initialSite: SiteState; siteAvailable: boolean }`.
- Consumes `getSiteStateResult`, `SiteState`.

- [ ] **Step 1: Update the existing tests for two switches**

Every `getByRole('switch')` in `tests/ads-admin-ui.spec.ts` becomes `getByRole('switch', { name: /advertising enabled/i })`. Add a test: after login, a `Website enabled` switch exists and has `aria-checked="true"`.

- [ ] **Step 2: Run and confirm failure**

Run: `npm run test:e2e -- tests/ads-admin-ui.spec.ts`
Expected: FAIL — no website switch.

- [ ] **Step 3: Update the page**

`page.tsx` awaits both results when authenticated (parallel `Promise.all`) and passes all four props. Keep `available` handling for each.

- [ ] **Step 4: Update the panel**

Add `site` state and `toggleSite()` POSTing `/api/admin/site/state`. Render a second block:

```
Website is ON/OFF
[switch aria-label="Website enabled"]
Last updated: ...
When OFF, public pages redirect to GlossGenius.
```

Disable the switch when `busy || !siteAvailable`. Show an unavailable error when `!siteAvailable`. Reuse the existing switch CSS; add `.setting`, `.divider`, `.hint` styles for spacing.

- [ ] **Step 5: Run and confirm pass**

Run: `npm run test:e2e -- tests/ads-admin-ui.spec.ts`
Expected: all tests pass, including the new website switch test.

---

### Task 4: Public redirect

**Files:**
- Modify: `src/app/(main)/layout.tsx`
- Modify: `src/app/not-found.tsx`
- Modify: `tests/ads-site.spec.ts`

**Interfaces:**
- Consumes `getSiteStateResult` and `GLOSSSGENIUS_URL`.

- [ ] **Step 1: Add the redirect assertions to `tests/ads-site.spec.ts`**

Keep the Task 2 API test. Add a UI test: login, click the `Website enabled` switch to OFF, assert `GET /` returns 307/308 with the GlossGenius location, assert the admin page returns 200, click the switch back ON, assert `GET /` returns 200. Also assert an unknown path (`/no-existe`) returns 307 when the site is OFF.

- [ ] **Step 2: Run and confirm failure**

Run: `npm run test:e2e -- tests/ads-site.spec.ts`
Expected: FAIL — `/` and `/no-existe` return 200 while the site state is OFF.

- [ ] **Step 3: Implement the layout redirect**

In `src/app/(main)/layout.tsx`:

```tsx
import { redirect } from 'next/navigation';
import { getSiteStateResult } from '@/lib/ads-store';
import { GLOSSSGENIUS_URL } from '@/lib/ads-config';

export const dynamic = 'force-dynamic';

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const site = await getSiteStateResult();
  if (site.available && !site.state.enabled) redirect(GLOSSSGENIUS_URL);
  // existing render unchanged
}
```

- [ ] **Step 4: Implement the 404 redirect**

In `src/app/not-found.tsx`, add `export const dynamic = 'force-dynamic'`, make the component async, read `getSiteStateResult`, and redirect with the same condition before rendering.

- [ ] **Step 5: Run and confirm pass**

Run: `npm run test:e2e -- tests/ads-site.spec.ts`
Expected: all tests pass.

---

### Task 5: Full verification and docs

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Document the new switch**

Add to the hidden panel section: "Website switch: when OFF, public pages 307-redirect to GlossGenius. The panel and APIs stay reachable. Database errors leave the site up."

- [ ] **Step 2: Run everything**

Run: `npm run typecheck`
Run: `npm run test:store`
Run: `npm run test:e2e`
Run: `npm run build`
Expected: all exit 0; the E2E suite includes the new site tests and existing ads tests.

- [ ] **Step 3: Commit on main (no push)**

```bash
git add -A
git commit -m "feat: add website kill-switch to studio control" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"
```

Do not push.
