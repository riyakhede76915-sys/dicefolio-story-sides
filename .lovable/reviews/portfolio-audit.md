# Dicefolio verification — 8 December 2026

## Fresh Lighthouse measurements

Audited with Lighthouse 13.7.0 using its default mobile configuration and real Chromium. No audit settings, application features, or scoring checks were suppressed.

| Page | Before A / BP / SEO | After A / BP / SEO |
|---|---|---|
| / | 100 / 100 / 100 | 100 / 100 / 100 |
| /introduction | 100 / 100 / 100 | 100 / 100 / 100 |
| /about | 100 / 100 / 100 | 100 / 100 / 100 |
| /education | 100 / 100 / 100 | 100 / 100 / 100 |
| /experience | 100 / 100 / 100 | 100 / 100 / 100 |
| /work | 100 / 100 / 100 | 100 / 100 / 100 |
| /contact | 100 / 100 / 100 | 100 / 100 / 100 |

The published homepage also measured 100 / 100 / 100 before editing. The supplied historical scores were 94 / 73 / 54; these failures were not reproducible on the current website. No corrective redesign or score manipulation was necessary. After scores apply to the updated preview; the two content changes require publishing to reach the live URL.

## Findings

- All seven pages have unique titles, descriptions, Open Graph metadata and self-referencing canonical URLs. Exactly one main landmark was confirmed per page; meaningful images have alt text.
- Existing sitemap and robots rules correctly include all public chapters. Existing Person/ProfilePage markup uses stated portfolio facts.
- No scored Lighthouse Accessibility, Best Practices or SEO failures remained before or after edits.
- Lighthouse reports missing large-bundle source maps as an unscored diagnostic, not a failing scored audit. No source maps or dice dependencies were changed unnecessarily.
- Application code does not use IndexedDB. The only application browser-storage usage is the small sound-preference value. Lighthouse audits completed successfully.
- There were zero available real-visitor web-vitals readings in the last seven days; no field page-speed improvement is claimed.

## Requested changes and tests

- Added the original 20,126,488-byte PDF to page 5, alongside the six unchanged activities. Downloaded copies matched the uploaded PDF by SHA-256 on desktop and mobile.
- Complete ten-page image preview is available in a keyboard-accessible dialog, with lazy image loading and a lightweight cover. The original PDF is fetched only when opened or downloaded.
- Open PDF returns HTTP 200 and application/pdf. Headless Chromium does not visually render its PDF tab; actual preview pages and original download were verified separately.
- Removed only Beyond the Job Description from Experience; internships, certifications and skills remain.
- Verified 1280px desktop and 390px mobile layouts, complete preview scrolling through page 10, Escape dismissal, download and absence of page errors.
- Dice roll successfully navigated to /work. All nine dice tests and the existing routing test passed.
- Existing design, colours, typography, dice implementation, sound, animations and navigation were left unchanged.
