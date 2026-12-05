# Azorian Solutions — Precision Apex

Next.js static-export website. See `docs/CHANGELOG.md` and `docs/VALIDATION.md` before deploying.

## Setup

Use Node 22 or a version supported by the locked Next.js release. From the project root, install the supplied Space Grotesk variable font (the original font archive is separate from this deliverable):

```sh
unzip -p '/path/to/Space_Grotesk(1).zip' SpaceGrotesk-VariableFont_wght.ttf > public/brand/space-grotesk.ttf
npm ci
npm run dev
```

The font is not bundled; without this step the site falls back to Arial. The font license is retained. Optionally set `NEXT_PUBLIC_WEB_GA_ID` in `.env.local` to your real GA4 measurement ID before building. Do not commit secrets. CookieYes remains client-only.

## Validate and deploy

```sh
node docs/syntax-check.cjs
npx tsc --noEmit
npm run lint
npm run build
npx serve out
```

Publish the contents of `out/` to your static host. Keep trailing-slash directory routing and the custom domain. Verify all 12 routes, consent accept/reject/recall and persistence, analytics only after consent, mobile navigation, tab keyboard interaction, portrait blending, and social preview metadata before production. No server runtime is required. `next start` is not the deployment method for static export.
