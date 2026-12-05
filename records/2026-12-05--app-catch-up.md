# 5 Dec 2026: bring urgewalk.app up to date with the app

## Request
Founder, 5 Dec 2026: "the website will need to be updated, some new things aren't shown, we can give this task to grokbot." Then, on the gaps draft (`~/Documents/GrokBot/site-gaps-2026-12-05.md`), "Yes, go ahead on a branch" with answers on the five open questions, plus a Privacy wording change.

## What was wrong
The public site still described the app as it was on 25 Nov. Since then the app has gained a Watch Steps page, the Watch's own Open walk length, a Days widget, Share a page, a History filter, and a way to log a moment or fill a missed check-in. 1.0 is planned to ship Premium with Autumn, Harbour and Winter (price not announced). A line on Ride one out said "nothing leaves it," which the privacy rule forbids. Footers still said "coming to iPhone" though the Watch app ships the same day.

## Changes
- Every public page: "coming to iPhone" is now "coming to iPhone and Apple Watch," including the home age-cap (D006).
- Watch plate (`index.html`): the words mention Steps and the Watch's own walk length, Open by default. The 25 Nov walk, breathe and ground captures stay. A comment placeholder marks where Claude will add a real Steps capture after urge-walk-ios PR #338 merges. No picture was drawn or generated. Plates VII–IX are unchanged; the new record facts live on Support and Privacy.
- `premium.html`: "Free forever" is now "The free core" (D122). A "With 1.0" section names Autumn, Harbour and Winter, and says those worlds are not in the app today. Price is TBD. App icons are not mentioned.
- `support.html`: the data-stored answer uses the official privacy line; the cost answer matches the 1.0 plan; walk length names the Watch; four new questions cover Share a page, the History filter, logging a moment or filling a missed check-in, and the Days widget.
- `privacy.html`: the meta description is exactly "No account, no analytics. Your personal records stay on your iPhone and your Apple Watch." The short version drops "Nothing is sent to us" and opens with "No account, no analytics." The widgets section names the Days widget. Last updated December 5, 2026.
- `terms.html`: §4 names the 1.0 plan and three worlds; price is TBD. Last updated December 5, 2026.
- `ride.html`: the finished-ride line uses the official privacy line instead of "nothing leaves it." The page's Content-Security-Policy hash for that inline script was updated to match (one self-fix after `npm run check` failed on the old hash).
- `walk.html`: the app-record sentence names the iPhone and the Apple Watch.
- `book.css`, `book.js` and `site.js` were not changed, so `?v=r21` and `sw.js` VERSION were left as they are.
- CNAME, and the filenames of privacy, terms and support, were not touched.

## Verification
`npm run check`: RESULT: PASS (accessibility 100; 73 internal URLs returned 200; no console errors or overflow at 390px). First run failed on the Ride page's Content-Security-Policy hash after the finished-ride line changed; the hash was updated and the check passed on the second run.
