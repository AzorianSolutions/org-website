# Changelog — Precision Apex

- Centralized approved palette, typography, button, paper, tab, link, divider and list defaults in the existing MUI theme; removed legacy orange/blue and old font CSS. Responsive heading and spacing rules replace rigid sizes.
- Header: approved Signature SVG, sticky white surface, active route indication, compact mobile menu, prominent contact CTA. Footer: reversed SVG, deep navy, responsive columns, retained existing links. Flat SVGs available for simplified reproduction.
- Shared shell: theme-aware baseline, skip link, main landmark, full-height layout. Existing Redux architecture retained.
- Shared service cards: restrained border, blue accent, compact icon, equal-height layout and descriptive link. Homepage: two primary navigation calls to action, corrected mobile grid widths, responsive service tabs. All marketing pages: responsive vertical rhythm, restrained photo shadows, primary contact actions where applicable. Existing service page sections and copy retained; legal text unchanged. Founder portrait remains original gradient PNG.
- Converted non-portrait marketing photography to WebP and updated imports; original PNG/XCF assets retained for editing. Secondary approach photos lazy-load. No new stock photography was acquired.
- Replaced favicon, added approved icon set and manifest, preserved Facebook artwork, created twelve distinct 1200x630 social cards from supplied photography and brand assets. Canonicals and sitemap aligned with trailingSlash. Existing page descriptions and keywords retained.
- Consolidated duplicate CookieYes initialization into client-only consent module and replaced placeholder GA measurement ID with environment value. Runtime behavior requires testing.
- Preserved package manifest, lockfile, static export configuration, routes and contact information. Added public hosting markers. No dependency upgrades.
- Space Grotesk local font setup is required using the supplied original archive; font binary not redistributed. Legacy unused assets and dependencies intentionally retained to minimize migration risk.
