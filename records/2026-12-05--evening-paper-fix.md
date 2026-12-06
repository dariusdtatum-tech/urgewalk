# 5 Dec 2026: Evening paper fix (bars, tile, progress line)

## Request
Founder, 5 Dec 2026: three Evening fixes on one new branch (not inside app-catch-up): the top and bottom bars match the page paper, the evening paper tile is re-cut as a seamless tile, and the reading-progress line stops glaring.

## What was wrong
- `header.head` and `nav.turn` were flat `#27221b`. Measured in Evening, the bars came out about RGB 39,34,27 and the page about 35,31,25, so the strips read as a lighter material.
- `assets/paper/paper-evening.webp` was 1.4 KB, blocky, and drifted about 5 levels from top to bottom (rows 0 to 60 averaged 29.1, rows 540 to 600 averaged 25.7), so a hard horizontal seam showed every 600 px.
- `.turn .rule i` was drawn in `var(--ink)`, bright cream in Evening.

## Changes
- `book.css`: `body`, `html:not(.opening) .head` and `html.js .turn` now share one background, `linear-gradient(var(--wash),var(--wash)), var(--scan) 0 0/600px 600px, var(--paper)`, with `background-attachment: fixed`, so the grain lines up across the page and both bars. One new rule, `html[data-light=evening] .turn .rule i{background:var(--quiet)}`.
- `assets/paper/paper-evening.webp`: re-cut (below), 1,434 B to 29,118 B.
- `scripts/make-evening-paper.py` (new): the deterministic recipe for the tile, so it can be rebuilt.
- `?v=r23` on every page and `sw.js` VERSION `uw-2026-12-05-r23` (main had `?v=r21` with VERSION r22; both are r23 now so returning visitors fetch the new stylesheet and tile).
- `.help` pill: `background:transparent` so it no longer sits as a flat `--paper` patch on the now-textured header. Its border (`var(--rule)`) and text (`var(--ink)`) stay clearly readable in Daylight and Evening; ink-on-header contrast is about 13:1 by day and 14:1 by evening. Cache stays at r23. Re-ran `npm run check` on a clean clone of this commit on the founder's Mac mini: RESULT: PASS (axe 0 violations, 22 runs; Lighthouse accessibility 100; 73 URLs 200; no console errors or overflow at 390 px).

## How the tile was made
- Source: `assets/paper/paper-day.webp`, the 600 px tile cut from the 1922 Canson & Montgolfier sample-book scan (public domain). No larger scan is kept in the repo, so the daylight tile is the source. No generated or AI texture.
- Steps: take the luminance; divide by a 40 px Gaussian blur (wrapped at the edges) to flatten the tone; cross-fade the tile with itself shifted by half a tile (sine weights, power-preserving) so every edge is interior detail; normalise to unit variance; scale to a grain of about 2.6 levels; tint to the evening paper colour at the previous tile's mean (31.97, 27.58, 22.40); export WebP at quality 98, nudging the mean back after the encoder's colour conversion.
- Measured on the exported file: top 20 rows average 27.00 and bottom 20 rows average 27.27 (difference 0.27, acceptance is within 1); left 20 columns 27.31 and right 20 columns 27.54. Mean (31.66, 27.72, 22.31); the old tile's was (31.97, 27.58, 22.40). Ten 60-row bands run from 27.06 to 27.40.
- Tiled 2 by 2, no seam. In a page screenshot, the step between rows 590 and 610 (the old seam) was 1.9 levels before and 0.5 after, against 0.1 to 0.13 between ordinary rows.

## Measured (headless Chromium, 1280 px desktop, Evening, colophon 13/13)
| | bars | page |
|---|---|---|
| before | 39,34,27 | 35,31,25 |
| after | 35,31,25 | 35,31,25 |

Daylight bars went from 233,225,207 to 234,227,210 (page 233,226,208): they now carry the same grain as the page. Daylight page text, layout and colours are unchanged; the grain sits at a fixed position instead of scrolling, so about 4 to 5 percent of pixels differ by more than 3 levels (largest difference 9) on the colophon.

## Verification
`npm run check`: RESULT: PASS (axe 0 violations on all 11 pages at 390 and 1440 px; Lighthouse accessibility 100, best practices 100; 73 internal URLs returned 200; no console errors or overflow at 390 px). It was run on a clean clone of this branch on the founder's Mac mini, because Node 24 on the build box crashes in the check's HTTP client on main as well.

## Follow-up: Help pill (same PR)
The `.help` pill still used `background:var(--paper)`, so in Evening it read as a flat patch slightly lighter than the textured header. It is now `background:transparent`. The border and the text stay clearly readable in both modes: ink-on-pill-paper contrast is 13.4:1 in Daylight and 14.1:1 in Evening (well above 4.5:1). Measured on the exported file, the paper inside the pill and the header around it agree to within 1 level (Evening phone: pill 35.4,31.0,24.7 against header 35.0,30.6,24.4, difference 0.4; Evening desktop difference 0.1). Cache stays at r23.


## Follow-up: Help pill during the opening (same PR)
With the pill transparent, the first-visit home opening (`html.opening`, the cloth cover) left HELP 988 as dark ink on the dark green cloth, about 1.6:1 in Daylight. Added `html.opening .help{background:var(--paper)}` so the pill keeps a paper fill during the opening only, and stays transparent on the pages. Checked in a fresh session (no prior `uw-opened`) in Daylight and Evening, phone and desktop: during the opening the computed fill is `rgb(233, 225, 207)` by day and `rgb(39, 34, 27)` by evening, and ink-on-pill contrast is 13.2:1 and 13.5:1. After the opening, computed background is `rgba(0, 0, 0, 0)` again and the pill paper matches the header to within 1 level. Cache stays at r23. Re-ran `npm run check` on a clean clone of this commit on the founder's Mac mini: RESULT: PASS (axe 0 violations, 22 runs; Lighthouse accessibility 100; 73 URLs 200; no console errors or overflow at 390 px).
