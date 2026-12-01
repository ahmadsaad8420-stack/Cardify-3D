# Cardify 3D - Security review

Scope: static review plus browser testing of the standalone edition. Not a penetration test or certification.

## Threat model
Client-only design tool. No backend, accounts, cookies, analytics or network requests. The realistic risks are (1) script injection through card text or imported/stored data, (2) loss of local data, (3) exposure of unencrypted local data on a shared device, and (4) weak hosting configuration.

## Verified in a real browser (Chromium, standalone edition)
- HTML/script typed into name and company fields is rendered as text; no script ran.
- Corrupt LocalStorage, oversize fields, wrong types, and invalid accent colours are rejected or normalised on load.
- Backup import rejects non-JSON, wrong structure, unknown card types and over-long fields, caps at 200 cards, 1 MB file size, and never overwrites existing cards.
- CSP (`default-src 'none'`, script allowed only by SHA-256 hash, no network, no frames/forms) produced no violations during normal use. If you edit the script in `index.html` you must recompute the hash or the page will stop working.
- No `eval`, `new Function`, `document.write`, or `innerHTML` with dynamic data in the standalone script.

## Verified by static review / unit test (React source)
- No `dangerouslySetInnerHTML`, `eval`, or `new Function`.
- Storage validator tested in Node: rejects bad type, over-long text, oversize photo, junk and corrupt JSON.
- Photo pipeline re-encodes to JPEG via canvas, which also strips EXIF/GPS.

## Not verified (needs your machine)
- `npm install`, `npm run typecheck`, `npm run build`, `npm audit` (no network here). No lockfile is included; run `npm install` and commit `package-lock.json`.
- The React app was not run in a browser.
- Safari, Firefox, and real phones.

## Known limitations
1. LocalStorage is not encrypted; do not store sensitive data. Exported backups are plain JSON.
2. GitHub Pages cannot send security headers; the standalone page relies on its CSP meta tag, which cannot set `frame-ancestors` (clickjacking protection). Netlify/Vercel configs are provided for the React build.
3. The React CSP keeps `style-src 'unsafe-inline'` because of inline styles used by the UI libraries.
4. Personal contact details are public by design; confirm before publishing.
5. The legal text is general template text and has not been reviewed by a lawyer.
