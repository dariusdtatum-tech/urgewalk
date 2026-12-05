# 5 Dec 2026: the site's icon is the app's Hag Stone

## Request
Founder, 5 Dec 2026: "can we update the website icon to the new icon, it still has the old icon on it."

## What was wrong
The site still served the Sea glass test icons from 11 Nov (`-sg11`). The app's icon has been the vector Hag Stone since 2 Dec (urge-walk-ios D158) and is locked for 1.0 (D173).

## Changes
- `scripts/build-icons-hagstone.py` (new): reads `UrgeWalk/UrgeWalk.icon` (icon.json's light fill #E8DEC9 and `Assets/stone-light.svg`) from the app repo's origin/main and writes the `-hs5` set with rsvg-convert: tab SVG and 16/32 favicons (rounded), 180 apple-touch (full bleed), 192/512 manifest icons (rounded), 512 maskable (full bleed, stone at 80% inside the safe zone).
- Every page, `manifest.webmanifest` and `sw.js` point at the `-hs5` files; `sw.js` VERSION is `uw-2026-12-05-r22` so returning visitors get the new icons.
- `DESIGN-RULES.md`: a dated Icon line names the current set; the Nov 11 line is history.
- The old `-sg11` files stay in `assets/` (nothing links them), so an old cached page never shows a broken icon.

## Verification
`npm run check`: RESULT: PASS (accessibility 100; 73 internal URLs returned 200; no console errors or overflow at 390px).
