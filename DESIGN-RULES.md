# Urge Walk website: design rules (read before any change)

Rebuilt from nothing on Nov 8 2026 (founder: "make the website anew instead of just a replacement for its old self"). The earlier rules (A2 icon, cream pages, Plus Jakarta Sans, wave video) are history in git; they no longer apply. Concept and research: `urge-walk-app/docs/design/WEBSITE-ISLAND-WALK-2026-11-08.md`.

> **Archived 25 Nov 2026.** The island-era files (old place photographs, phone captures, motion loops, `previews/`, and the scripts `check-parity.py`, `check-light-switch.cjs`, `reveal-colours.py`, `steady-loop.py`, `build-motion.py`, `scripts/capture-app/`) left the repo; they stay in git history before this commit and in the founder's local archive. Notes below that name them are history, not current instructions.

## The aim (founder, Nov 8 2026; these govern every choice below)
> "I want us to reach a level where we do have it as anti slop for sure. I want it to be sophisticated elegance. I want it to be creative as well. It's okay to aim high in a way that is different and not safe. It's okay to be ambitious and go a different path in pursuit of sophisticated elegance."

What that means here:
- **Sophisticated elegance:** restraint with craft. Fewer elements, finer type, generous space, exact alignment, nothing repeated by habit. Every place is composed, not templated.
- **Creative and not safe:** each place gets its own composition; type can be very large, can sit on a horizon, can cascade; a place may carry almost no words. Interactive moments are real (the breath, Island light), never gimmicks.
- **Anti-slop, for sure:** no generic SaaS sections (feature grids, logo walls, stats, testimonials, carousels), no stock people, no rainbow or decorative gradients, no pills around static text, no blobs, no looping attention-seekers. Glass is allowed only when it is crafted: over a photograph, with a visible hairline edge, readable text and an opaque fallback.
- **Rules that came from tools are not rules:** the earlier navy-everywhere look and the ban on glass were defaults (the app's palette, a generic "anti-slop" skill, the old site's rules), not the founder's. Founder direction wins; skills inform craft.

## The idea
The site is a walk across the island, and the island follows the visitor's time of day (Island light, as in the app: daylight 5:00–16:59, evening otherwise; a Daylight · Evening switch overrides it, remembered on this device only). The site is a walk across the island. Each place of the app is a full-screen photograph with a caption (number · place · light) and a few lines; scrolling dissolves the island from one place to the next and ends at night. Every feature is said through its place, never as a feature grid. Each place has its own composition (elegance pass, Nov 8):

| Place | Composition |
|---|---|
| Sheltered Coast | "Urges pass, *like waves.*" set across the sky, very large; lede and "Coming to iPhone." at the foot |
| Clearing | words right, the Ride it out screen in glass left, the tree between; four answers with italic roman numerals |
| Path Ahead | one enormous line, "Walk *it out.*", at the foot of the boardwalk; lede top right |
| Tide Pool | the breath in a glass ring over the water, centred |
| Shore | five to one: the senses typeset as a narrowing cascade |
| Cove | a pause: one italic line, almost nothing else |
| Shelter | a journal page on glass with ruled lines; the journal screen beside it |
| Outlook | "Passed. Eased. Stayed." set large along the horizon |
| Cottage | "Yours, *and only yours.*" with a glass note of privacy lines |
| Night | "Coming *to iPhone.*"; the founder's letter with a drop cap |

## Identity
- **Colour:** the photograph supplies the colour (the app's rule since Nov 8). Each place carries its own tone and deep shade, measured from its photograph by `urge-walk-app/scripts/island/build-site-images.py` (`--tone`, `--deep` per place and light); captions, hairlines, buttons and the trail take the place's tone. No navy anywhere (founder, Nov 8: "The blue is still on the site"; Figma round 1, option B, "B makes the most sense"): each page's night is the deep shade of its own place, set by `data-place` on `<body>` (the walk ends at the Cottage; Support the Cottage, Privacy the Shelter, Terms the Outlook, For helpers the Cove, Premium the Trailhead, Breathe the Tide Pool, Ground the Shore), and it follows Island light. The browser bar follows it too. Cream ink `#faf7f1`.
- **Type:** Cormorant Garamond 300 and 400 (upright and italic) for display, set large with tight leading; italics for the turn in a line; Inter 400/500 for text; captions in small tracked capitals. Self-hosted in `assets/fonts`, OFL licences in `assets/licenses`. Headings end with a full stop when they are sentences.
- **Icon, 20 Dec 2026 (current):** the site's icons are the app's 1.0.1 icon, Journey v2 (urge-walk-ios D410, D419, D535): three prints along a cove shore, the Field Book day look, byte-identical to `UrgeWalk/UrgeWalk.icon/Assets/iphone-day.svg` on the app's origin/main. Files `assets/icon-jv2.svg` (rx 230 corners) and the `-jv2` PNGs: 16/32 favicons and 192/512 manifest icons rounded, 180 apple-touch and 512 maskable full bleed, `favicon.ico` from 16/32/48. The 5 Dec line below is history.
- **Icon, 5 Dec 2026 (history):** the site's icons are the app's 1.0 icon, the vector Hag Stone (urge-walk-ios D158, locked for 1.0 in D173), light look: the stone on cream #E8DEC9. Files `assets/icon-hs5.svg` and the `-hs5` PNGs, built by `python3 scripts/build-icons-hagstone.py`, which reads `UrgeWalk/UrgeWalk.icon` from the app repo's origin/main. The Nov 11 line below is history.
- **Icon, Nov 11 2026 test:** the founder is living with the Sea glass colourway on his Home Screen for a day; the site serves `assets/icon-sg11.svg` and the `-sg11` files (`python scripts/build-icons.py --seaglass`). Switching back means pointing the pages, manifest and `sw.js` at the `-n10` files again (kept) and bumping the cache. Not decided as the main icon.
- **Icon:** the app icon of Nov 10 (the October form, evening sea and amber path, light version; `assets/icon-n10.svg`, favicons, Apple touch icon, manifest icons), built only by `scripts/build-icons.py` from `urge-walk-app/assets/icon-src/icon-light.svg`. The floating Ride it out pill keeps the two-wave glyph (founder: it explains the action, not the brand).
- **Photographs:** both lights of every place are in the repo and loaded through `places.css` (CSS custom properties per place and light), so a visitor downloads only their light's nine photographs. The app's place photographs, web-size crops only (wide 2000 × 1125 and tall 900 × 1600 WebP), built by `urge-walk-app/scripts/island/build-site-images.py` with the app's shared grade. Never original or full-size files (narrowed photo rule, founder, Nov 8). No people; check every new crop at full size. Footer credit: "Stock photography: Unsplash+". Only images a page uses live in the repo.
- **Legibility:** a local veil in the place's own deep shade sits only behind the words, so the photograph keeps its light; cream text at 4.5:1 or better on the veiled area. Glass where it earns its place (app screens, the breath, the Cottage note, the header after scrolling): blur over the photograph, a tint of the place's deep shade, a hairline edge, an opaque fallback without `backdrop-filter`.
- **App screens:** real captures of the current app with sample data (`assets/screens/`), one per place at most, framed by a hairline. Never a grid of mockups. App first (Nov 10, founder: "i want people to be focused on the app"): the first screen shows the app itself, and every place that has a screen shows it, on phones too; a screen may be a short recording of the real app.

## Motion
- Interface: 150–300 ms, ease-out, `transform` and `opacity` only.
- One optical exception: the place crossfade, 520 ms, with the arriving photograph settling from 1.035 (the app's `PLACE_FADE_MS`, close to `PLACE_SETTLE`).
- Each place's words rise once when it arrives (opacity and 10 px, 300 ms, staggered 60 ms); never again, never on loop.
- Scroll is never taken over or pinned. Reduce Motion: nothing moves; each place is a plain section with its own photograph. Without JavaScript the page reads the same way.

### Motion direction (founder, Nov 9 2026)
"This is the path that we need to take moving forward": real moving footage (sea, grass, branches in the wind), 4K where the screen can use it, and a still for devices that need it. It supersedes "no looping" for footage only; the interface rules above still hold.
- Footage from Pixabay, real camera footage only (anything tagged "ai generated" is excluded); no people, animals, houses, boats or brands.
- No gimmicks (D411, D412, 12 Dec 2026): no urge timers, waves or toy widgets. People look at the site, get the vibe of the app, use anything genuinely useful, and go about their day. The only web tools are Walk, Breathe and Ground.
- Sources per device: 2160p on large sharp screens, 1440p otherwise, a tall 1080 × 1920 cut on phones; a still poster under Reduce Motion, Save-Data or 2G, and a "Motion on / off" switch for everyone.
- Seamless loops, no audio, a crossfade at the seam; the poster frame is always present.
- Living places (Nov 10, founder: the site should open with an arrival and "move throughout", like the app): the walk opens on the arrival (boat nearing the island, played once, resting on its last frame), and every place with an app loop moves; only the place in view plays, footage loads only near the visitor, the poster is the loop's first frame. The island-map card is gone (founder, Nov 10).

## The place on the phone (approved: founder said "merge" on Nov 17 2026, PR #41; see `records/2026-11-17--windows.md`)
Founder: "I think it would be cool if the only visual of the place was on the phone/app and then you click it to reveal the visual"
- This changes two rules above for the homepage: a place's words sit on its own deep colour, and its photograph shows only inside the app's phone until the visitor taps it (not a full-screen photograph while you scroll); and clip-path joins the optical exceptions (the place growing from the phone to the full screen, 520 ms; 300 ms to close).
- Colour comes from the picture the visitor sees (founder, Nov 17: "make the colors connect with the visuals"): `scripts/reveal-colours.py` reads each loop's first frame and sets the page colour (its main hue, dark, cream text at least 12:1), the accent, and the card (the picture's sky, horizon and ground, top to bottom, with "Step in" at least 4.5:1). Never pick these by hand.
- Placement (founder, Nov 17: "the phone/app should be placed on in a way that makes sense relative to the words"): each place is one pair, its words and its phone side by side and centred together, the phone on alternate sides down the walk. On phones the words come first and the phone right under them.
- Each phone sits in its card, with "Step in". Tapping it fills the screen with the place's footage, never the app. Close with the ✕ or Escape; "Next: …" and "Need help now? 988" stay at the foot.
- A place with no phone (the Cottage) keeps its words on its colour, with no picture.
- The arrival: its words on the Coast's colour and a screen-wide card of the boat footage with the phone inside; tapping either opens the footage alone.
- No sound (founder, Nov 17: "we dont need sound if there is an issue").
- Without JavaScript the cards show and nothing opens. Under Reduce Motion or Motion off an opened place shows its still until "Play the loop".

## Pages
- `index.html`: the walk (places 1–9, then Night: Coming to iPhone and the founder's letter). Trail index at the right on wide screens.
- `places.css`: generated from `tones.json` (place colours) by the site generator; never edit by hand.
- `breathe.html` (the Tide Pool) and `ground.html` (the Shore): full-screen free tools. Timings and steps from `tools.json`.
- `support.html`, `privacy.html`, `terms.html`, `helpers.html`, `premium.html`: reading pages under a short band of their place (Cottage, Shelter, Outlook, Cove, Trailhead). The app links to Privacy, Terms and Support: keep those addresses.
- Every page: the same header (brand, Island light switch, Breathe, Ground, Support; glass in the current place's deep shade once scrolled), the same footer (crisis line, links, credits), the pre-launch `noindex`.

## Before launch
- No fake App Store badge: "Coming to iPhone" at most twice on a page. No press logos, ratings, percentages or counters.
- Remove the `noindex` meta from every page at launch.

## Copy
- Plain, short, and kind. Second person, sentence case, no exclamation marks.
- Never shame. Say "Reset is okay, you're still here", not "You failed" or "Streak lost".
- Banned words: delve, vibe, seamless, elevate, unlock, unleash, empower, journey (as filler), supercharge, game-changer, revolutionize, cutting-edge, leverage, robust, harness, tapestry, embark, "level up", "crush it", and "next-level".
- Breathe text never mentions walking. No political or sexual references. 18+ audience: speak to adults.
- Check-in outcomes are Passed / Eased / Stayed. The island never changes with progress.
- Wherever help is mentioned, the crisis line is one line away: 988 in the US, findahelpline.com elsewhere.

## Before you ship
Check every page at 390 px and 1440 px, with and without Reduce Motion; no horizontal scroll; every image loads; tap targets at least 44 px; text contrast at least 4.5:1; `scripts/check-hidden-unicode.sh` passes; no banned words. Also run `npm run check` (see AGENTS.md, Before you open a PR) and paste the summary into the PR.

## 25 Nov 2026: the book (direction change; the founder approved the proposal and `mock-a`)
This section overrides the island rules above for the **home page only** (`index.html`, `book.css`, `book.js`). The earlier rules say the photographs are the pages (a walk across the island, full-bleed places, a veil in the place's deep shade behind the words). The book says **photographs are plates on paper**. Other pages keep the island until they are moved over one by one.
- **The home is the book's contents as a scroll:** Plate I (the Sheltered Coast) as the hero; Plates II to IV (the Path Ahead, the Open Water, the Shore: Walk, Breathe, Ground), one still each, with a "Takes" line and a link to the free tool; the privacy sentence verbatim ("Personal recovery records stay on your iPhone and your Apple Watch, always."); "For adults 18 and older"; "not a crisis service"; Help; Community (Discord, adults only, its own terms apply); Keep it on your phone. No pricing, no Premium. Use the app's current place names.
- **Nothing is darkened.** No veil, scrim or gradient over a photograph, ever. A plate is a still inside a hairline frame on paper. The cloth cover is the only dark surface and it is a surface, not a veil over imagery. (The header takes the paper colour once the opening is over; it never tints a photograph.)
- **Paper:** the 1922 Canson & Montgolfier sample-book scans (public domain, approved by the founder), one 600 px tile per light, `assets/paper/paper-{day,evening}.webp`, under 11 KB, washed 50 to 55 percent with the paper colour so text stays above 4.5:1. **Cloth:** CSS and one 600 B SVG noise (`assets/paper/cloth.svg`). The founder's own cloth scan is not cleared for a public repo and is not used.
- **The opening** (cloth cover, a hinge turn, the Ex Libris endpaper, then the page; 3.6 s; no app icon): plays **once per session** (`sessionStorage` `uw-opened`) and **only on `/` with no hash**; deep links and other pages never play it. It is skippable by a tap anywhere or Esc, and by Help, a hash change or the end of the timeline. **No JavaScript, Reduce Motion or Save-Data: there is no cover**, and on wide screens the endpaper is simply the left leaf of the spread. It is CSS only (transform and opacity, plus a `visibility` flip at the end); the page is in the DOM from first paint; the stage is `aria-hidden`. **Help sits above the overlay at every moment** (header z-index 100 over the stage's 50) and never animates.
- **Two pages on wide screens (900 px and up):** endpaper (Ex Libris, contents) left, Plate I right. One page on phones.
- The head script's hash in the CSP covers the opening and light logic; any edit needs its hash recomputed (see `AGENTS.md`).

## 25 Nov 2026 (later): every page is the book (founder: "Looks good. Do the full site. Current visuals and everything.")
The book rules above now cover **every page**: `privacy`, `terms`, `support`, `helpers`, `premium`, `community` (new), `404`, and the tools `walk`, `breathe`, `ground`, `ride`. The island is retired: `site.css` and `places.css` are deleted, and no page paints a place behind its words.
- **One shell.** Same head script (so one CSP hash everywhere; the opening only ever runs on `/`), same header (Urge Walk, The book, Privacy, Support, and the **Help 988** pill on every page; it jumps to that page's own `#help` section, so a walk in progress is never lost), same footer (tools, Ride one out, Privacy, Terms, Support, For helpers, Premium, Community, email, the Daylight · Evening switch, credits). The floating Ride it out button and its dialog are gone with the island; the Help pill and the footer replace them.
- **Reading pages** (Privacy, Terms, Support, For helpers, Premium, Community): caption and title in the left margin on wide screens (a facing page), the text on the right, hairline rules between sections, FAQ rows as ruled rows. **No words were changed** on Privacy, Terms or Support (checked by comparing the text of `<main>` before and after).
- **The 404 is a blank leaf:** paper, one caption, the same words, ruled links.
- **Tools** show their place as a **plate on paper** (Plate II The Path Ahead, III The Still Pool, IV The Shore: the home's stills, in a hairline frame) with the tool on the facing page. Behaviour, ids, `data-*` hooks and no-JS fallbacks are unchanged (`site.js` and the Ground/Ride inline scripts were not touched; their hashes are unchanged).
- **Ride one out:** the sea plays **inside a plate**, never behind the words. The wave is drawn in ink on paper. The old veil (`.dim`, the foot's gradient) is gone. No JavaScript: the Shore still, the whole wave, a calm line instead of Start, as before.
- **Premium:** "Premium isn't available yet", the free list, "Price to be announced". Never a number.
- **Plate names and numerals are the app's** (`PlateNumeral`, `FieldBookPager.plate(forTile:)`, `Places.swift`): I The Sheltered Coast (Home), II The Path Ahead (Walk), III The Still Pool (Breathe), IV The Shore (Ground), V The Cove (Stay a while), VI The Shelter (Journal), VII The Outlook (History), VIII The Way On (Your progress), IX The Cottage (You). "The Open Water" and "The Tide Pool" are retired names. The home's contents lists all nine; only II to IV have a page on the site, so only they link.
- **Evening paper = the app's evening page** (Field Book: top `#27221B`, raised `#2A241D`, ink `#F3EDE2`, soft `#C2BAAD`, rule `#5A4C3B`), driven by the existing `html[data-light]` switch; the browser bar follows (`book.js`). Day paper stays the 1922 scan.
- **Captures:** Plates II to IV on the home are current captures of the app (`assets/screens/book/{walk,breathe,ground}-{day,evening}.jpg`, 390 x 844, from `website-captures/web/`), shown as phone-shaped plates and following the light switch (`img.is-day` / `img.is-evening`); each figure carries `data-capture="<screen>"` so a newer capture replaces the files. The Watch plate is text only (no Watch capture exists): one line, that Walk, Breathe and Ground are on Apple Watch; a `data-capture="watch"` marks where a picture goes later.
- **Community** (`community.html`): what the Discord is, adults only, the app's five house rules in its own words, one "Join on Discord" link (the app's `Community.COMMUNITY_INVITE_URL`), "Discord has its own terms". No claim of moderation or age checks (the app removed those lines on 22 Nov).

## 25 Nov 2026 (r6): the home operates like a book (founder: "if the website introduces itself as a book and with an index, it should operate like one. the visuals should have motion where they are at.")
- **Pages, not a long scroll.** With JavaScript the home is a row of leaves in one horizontal scroll-snap container (`#leaves`). A phone shows one leaf at a time (16 stops); a wide screen shows a spread (13): the contents beside Plate I, then one spread per plate (II to IX), the Watch, Privacy beside Community, Keep it beside Help, the colophon. Without JavaScript it is the same leaves in the same order as one plain vertical page.
- **Turning.** Swipe, a horizontal trackpad scroll (the browser's own snap), arrow keys, PageUp/PageDown (turn), Home/End (cover, colophon), the Previous and Next buttons, and on wide screens a vertical wheel that turns one spread (unless the leaf under it can still scroll that way). The folio ("iv / xvi") and a thin progress rule are always visible. Every page has a hash (`#plate-iv`), the contents entries and Help jump there, the back button turns back, and focus moving into an off-screen leaf turns to it. Skip links go to the contents and the colophon. Each leaf is `aria-roledescription="page"` with a label.
- **Feel.** The arriving page eases in with transform and opacity only, 300 ms. Reduce Motion: instant turns, no animation, no footage.
- **Motion in place.** Each plate plays the app's own loop where it sits (Coast, Path, Still Pool, Shore, Cove, Shelter, Outlook; the Way On and the Cottage are stills in the app, so stills here). Posters paint first and are the loop's first frame; only the page in view plays (IntersectionObserver), after the opening and idle; Reduce Motion and Save-Data show posters only. Day or evening follows the light switch (in the colophon).
- **One grid.** `--lx` (side margin; two make the gutter), `--top`, `--bot`, `--bl` (8px baseline), `--measure` at the top of the book block in `book.css` are shared by every leaf; captions sit at the top of each leaf and the folio is in the same place on every page. A leaf taller than the screen scrolls inside itself and shows "More below".
- **Help.** The Help 988 pill is in the header on every leaf and during the opening, one tap from the Help leaf.
