# Cardify 3D — Digital ID Card Maker

A responsive, browser-based card design studio for personal business cards, student ID concepts and employee ID concepts. Built by **SAAD SHEIKH**.

## Features
- Three card formats with format-specific fields and layouts
- Live editor with six visual templates, accent color controls and photo upload
- Lightweight CSS 3D tilt preview; reduced-motion support and static fallback
- Optional QR code generation with user-controlled content preview
- PNG export and print stylesheet
- Local card create, edit, duplicate, delete, search and filter
- Light/dark themes (light by default), responsive navigation and accessible form labels
- Browser-history-aware page routes and a custom 404 page
- Privacy, terms, disclaimer, developer and contact pages

## Technology
React 18, Vite 6, TypeScript, Tailwind CSS, Framer Motion, Lucide React, `qrcode`, and `html2canvas`. The card tilt uses CSS 3D transforms; Three.js is intentionally omitted because it adds no meaningful value to this lightweight card preview.

## Requirements
Node.js 20 or newer and npm.

## Install and run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Type check and production build
```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy
- **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` and `public/_headers` supply SPA routing and the same security headers as `vercel.json`.
- **Vercel:** import the repository; framework preset Vite, build command `npm run build`, output directory `dist`. The included `vercel.json` provides SPA rewrites and baseline security headers; review the Content-Security-Policy if you add external services.
- **GitHub Pages:** note that GitHub Pages cannot send custom security headers and returns its 404 page for deep links such as `/dashboard` on refresh, so Netlify or Vercel is the better home for the React build (the standalone `index.html` at the package root works fine on Pages). If you still use it, configure the repository base path in `vite.config.ts` (or set `GITHUB_PAGES=true` for the included `/cardify-3d/` base), then publish `dist` using Pages. For a repository with a different name, change the base path accordingly. A static `public/404.html` is included.
- No production domain is assumed. The sitemap is intentionally empty until you choose a domain; add absolute canonical URLs to `public/sitemap.xml` and a matching Sitemap URL to `public/robots.txt` before publishing.

## Routes
The app supports `/`, `/dashboard`, `/create`, `/my-cards`, `/templates`, `/about`, `/contact`, `/privacy`, `/terms` and `/disclaimer`. Unknown paths show an in-app 404 page when the host serves the SPA entry point.

## Screenshots
Replace these placeholders with actual screenshots before publishing:
- `docs/screenshots/home.png`
- `docs/screenshots/editor.png`
- `docs/screenshots/cards.png`

## Privacy
There is no backend, login, cloud sync, analytics, or advertising tracker in this initial build. Cards and uploaded images are stored in the current browser's LocalStorage as JSON/data URLs. QR generation and PNG rendering occur in the browser. Clicking email, telephone or external website links hands off to the user's device or the relevant external service. Browser LocalStorage is not encrypted by this application; do not store sensitive information. Clearing browser data may permanently remove saved cards.

## Security limitations
Input values are rendered as React text (not injected HTML). Photo uploads are restricted to PNG/JPEG/WebP and 5 MB, decoded, resized to at most 640 px and re-encoded as JPEG in the browser (this also drops EXIF/GPS metadata), then stored as data URLs and never executed. The app has no server-side validation because there is no backend. Production hosting should use HTTPS and platform security headers, including a Content-Security-Policy tailored to the deployment. The interface uses system fonts and does not require a third-party font request. Review and update dependencies regularly. This project does not claim absolute security.

## Developer
SAAD SHEIKH  
Email: [ahmad.saad.8420@gmail.com](mailto:ahmad.saad.8420@gmail.com)  
Phone: [+8801622792592](tel:+8801622792592)

## Legal
Student and employee designs are prototypes unless issued or authorized by the relevant institution. Users are responsible for content, permissions, and QR information they share.

## License
MIT. See [LICENSE](LICENSE).
