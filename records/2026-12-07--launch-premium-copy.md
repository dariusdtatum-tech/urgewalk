# 7 Dec 2026: bring Premium, terms, privacy, and support copy in line with 1.0

## Request
Founder, D318 (7 Dec 2026): apply `agent-reviews/2026-12-07-ag-batch2/SITE-HANDOFF-DRAFT.md` in `~/GitHub/urgewalk` on a draft branch (`site/launch-premium-copy-2026-12-07`), branched from `site/app-catch-up-2026-12-05` (`d3598fa`), without pushing live or adding prices on public pages, keeping the site's own fonts (`D224`).

## Changes
- `privacy.html`: updated `Last updated: December 7, 2026`; tightened the `Premium and seasonal worlds` paragraph to cover Apple-handled purchases and refunds, zero payment details reaching us, no other service receiving purchase data, and Apple-hosted world downloads sending none of your records.
- `terms.html`: updated `Last updated: December 7, 2026`; rewrote `meta description`, `.notice`, §4 (`Premium subscription`), Price and length, and §10 (`Changes`) in present tense, dropping `Premium isn't available yet`, `applies once Premium launches`, `planned to ship with 1.0`, and `Price TBD.`. Retained §9 (`Apple`) and its link to Apple's Standard EULA.
- `premium.html`: rewrote `meta` / `og:description`, `.lead`, `Seasonal worlds` (`Autumn, Harbour and Winter`), and `Price` in present tense, dropping `planned to ship with 1.0`, `It is not for sale yet.`, `Those worlds are not in the app today.`, and `TBD.`. No prices listed; local prices shown in the app.
- `support.html`: updated `Will Urge Walk cost money?` to present tense without `TBD` or `not for sale yet`.
- Fonts (`Cormorant Garamond` 300/400, `Inter`), `book.css`, `book.js`, `site.js`, CSP hashes, `CNAME`, and pre-launch `noindex` tags were left untouched (`D224`, draft branch only).

## Verification
- `scripts/check-hidden-unicode.sh`: `No hidden/bidi Unicode characters found.`
- `npm run check`: `RESULT: PASS` (Lighthouse mobile Accessibility 100, Best Practices 100; axe 0 violations across all 12 root pages at 390px and 1440px; 73 internal URLs returned 200; no console errors or horizontal overflow at 390px; Google mail guard PASS).
