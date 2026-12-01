# Cardify 3D - Audit report (December 1, 2026)

Severity: **Critical** = app broken or data lost, **High** = clearly wrong behaviour, **Medium** = quality/security gap, **Low** = polish.

## Problems found and fixed

| # | Severity | Where | Problem | Status |
|---|----------|-------|---------|--------|
| 1 | Critical | React `utils/export.ts` | Invalid regex (`\p{N}-_` with `u` flag) is a SyntaxError, so the module and the whole app fail to load | Fixed |
| 2 | Critical | Standalone | "+ New card" kept the old card ID and form data; saving overwrote the card being edited | Fixed |
| 3 | High | Standalone | Saved cards did not show on "My cards" until a page reload | Fixed |
| 4 | High | Standalone | Developer name white-on-white and links low contrast in default light theme | Fixed |
| 5 | High | React | Hex colour field could not be typed into | Fixed |
| 6 | High | React | 5 MB photos exceed the LocalStorage quota, so cards fail to save | Fixed (resize to 640 px JPEG) |
| 7 | Medium | Standalone | No Content-Security-Policy | Added (script allowed by hash only) |
| 8 | Medium | Standalone | Stored accent colour not validated; bad value silently became black | Fixed |
| 9 | Medium | Both | No way to back up cards | Added validated Export/Import (standalone) |
| 10 | Medium | `vercel.json` | HSTS `preload` is hard to undo; no CORP | Adjusted |
| 11 | Medium | `package.json` | Build tools in `dependencies`; no Node engine; no lockfile | Tools moved; lockfile needs your `npm install` |
| 12 | Medium | Docs | Claims such as "securely", "high-contrast" and "hardened PNG export" were not true | Corrected |
| 13 | Low | React | Light/dark default differed from docs; logo not keyboard-accessible; unlabeled icon buttons | Fixed |
| 14 | Low | Hosting | No Netlify config; 404 page link broke on sub-paths | Added `_redirects`, `_headers`; link fixed |

## Needs your action
1. Run `npm install`, `npm run typecheck`, `npm run build`, `npm audit` in `source-project/` and commit `package-lock.json` (this environment has no network).
2. Decide whether your email and phone number should be public (Developer page, footer, legal text, README).
3. Have the Privacy/Terms text reviewed for your country if you use this commercially.
4. Test on Safari, Firefox and a phone.

## Security verdict
Appropriate for a client-only design tool: no backend, no network requests, user text always rendered as text, validated storage and imports, CSP in place. It is **not** suitable for storing sensitive data (LocalStorage is unencrypted), and a GitHub Pages deployment cannot send real security headers. This is a review, not a certification.
