# Hidden Ads Super-User — Design

**Date:** 2026-12-08
**Status:** Approved in conversation

## Intent

Give the studio owner a completely unlisted control panel that turns all advertising on the public site on or off. The setting must persist across deploys and restarts on Vercel. Advertising must never appear inside the control panel.

## Goals

- A hidden admin route with password login and a 24-hour signed session cookie.
- One master ON/OFF switch for advertising.
- Persist the switch in Neon Postgres (`DATABASE_URL`), with a local file fallback for development.
- When ON: one popunder script, one 468×60 banner under the site header, and a direct-link ad tab opened on every click of `a`, `button`, or `summary` (original navigation still works).
- When OFF: no banner, no popunder, no click ads.
- Local screenshots of the result, stored outside the repository.

## Non-goals

- Per-ad-unit toggles.
- Ad revenue analytics or click reporting.
- User accounts, roles, or a public login.
- Multiple banners or multiple popunders per page.
- Consent-management UI.

## Constraints

- The site is Next.js 15 App Router, TypeScript, deployed on Vercel.
- Neon is the approved database. Vercel Marketplace integration supplies `DATABASE_URL`.
- `ADMIN_ADS_PASSWORD` lives only in environment variables. It is never committed.
- The admin route must not be linked, indexed, or listed in `robots.txt`.
- The banner script from Adsterra uses `document.write`; it must run inside an isolated iframe so it cannot overwrite the site.
- The duplicate `abscloud.org` script is loaded once, not twice.
- No commits unless the user asks.

## Decisions

- Secret route: `/studio-control-7f3c9a2b` (changeable in one place).
- Session: HMAC-signed value in an HttpOnly, SameSite=Strict, Secure-in-production cookie; 24 hours; derived key from the password; constant-time comparison.
- Login rate limit: 5 attempts per minute per IP, in-memory.
- Storage: Neon singleton table `ads_settings (id smallint primary key default 1 check (id = 1), enabled boolean not null default false, updated_at timestamptz not null default now())`. Lazy `CREATE TABLE IF NOT EXISTS` and `INSERT ... ON CONFLICT DO NOTHING`.
- Development fallback: `.data/ads-state.json`, gitignored, overridable with `ADS_STATE_FILE`.
- Public state: `GET /api/ads/state` returns only `{ enabled }`, `no-store`.
- Client behavior: `AdsProvider` fetches the public state on mount and every 60 seconds, loads the popunder once, mounts the banner, and installs one capture-phase click listener. The admin route is excluded.
- Direct links alternate between the two supplied URLs. `window.open(url, '_blank', 'noopener,noreferrer')`; the original click is not prevented.
- Banner: 468×60, centered below the header, rendered inside a sandboxed `srcDoc` iframe.
- Admin UI: standalone page (no site header/footer), login form, ON/OFF switch, last-update timestamp, logout.

## Failure behavior

- Missing `DATABASE_URL` → file fallback (local), never a crash.
- Database error → public state falls back to OFF; the admin panel shows the last-known state if available.
- Missing `ADMIN_ADS_PASSWORD` → login always fails closed; no default password.
- Wrong/expired/tampered cookie → login page.
- Ads OFF → no ad markup, no scripts, no click listener.

## Verification

- `npm run build` and `npm run typecheck` pass.
- Playwright E2E covers: login, wrong password, rate limit, toggle persistence, public state, banner presence, click-ad behavior, OFF behavior, `noindex` header, admin exclusion.
- Screenshots saved to `%TEMP%\vlb-ads-preview\`, never in the repo.
