# Remove Community

Darius asked on 1 January 2027 to remove Community from Urge Walk 1.0.2 and the website. Removed its homepage card, footer links, privacy and support copy, sitemap entry, and unused app screenshots. The old Community URL redirects to the homepage. The website change is independent of the app build and requires review before publication.

Verification: `node --test tests/community-removal.test.mjs` passed; `npm run check` printed `RESULT: PASS` before the unused screenshots were removed. Run both again after the removal.
