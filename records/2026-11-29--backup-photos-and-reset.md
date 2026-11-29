# 29 Nov 2026: backup now carries photos and voice notes; Reset path

## Request
Gemini's read-only audit (pass 01, 29 Nov 2026) found the privacy and support pages out of step with the app. Claude checked it against the app's code; the founder approved the fix ("Yes, fix both").

## What was wrong
- The app's backup now holds the photos and voice notes in Your reasons (app `UrgeWalk/Logic/BackupFile.swift`, `BackupCopy.intro`: "Your backup includes your trackers, walks, journal, reasons with their photos and voice notes, and your preferences ... An active walk, drafts, App lock and Journal lock are not included."). Privacy and Support said photos and voice notes were not in the file.
- Privacy said Reset app is under "You, then On this phone". In the app the row is under You, then Data and privacy (`YouList.swift`, `BackupCopy.resetRow`).

## Changes
- `privacy.html`: the Photos and Microphone lines say the file goes in a backup only if you make one; the backup paragraph lists the photos and voice notes and names what is left out (a walk still going, unsaved drafts, the two locks); Reset path is You, then Data and privacy; Last updated November 29, 2026.
- `support.html`: the backup answer matches the app's wording.
- Not changed: `terms.html` "Premium isn't available yet" is true until Premium ships; it changes with Premium slice D.
- No CSS or JS changed; pages are network-first in `sw.js`, so no VERSION bump.

## Verification
`bash scripts/check-hidden-unicode.sh`: "No hidden/bidi Unicode characters found."
Goes live only when the founder merges.
