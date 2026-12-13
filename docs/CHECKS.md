# Local verification and remaining live checks

Track A · the working tree was checked using Node 24. No production sign-off is implied.

| Area | Evidence |
| --- | --- |
| Clean installation | npm ci succeeded in both folders. Production-mode build succeeded with test configuration. TypeScript passed with no emit. |
| Scientific viewer | 23 site tests passed in total, including local folds, rotation, depth, parsing, API errors and the grouped collection. The three examples use distinct RCSB data. |
| Express | The included HTTP suite uses a local Auth and data service stand-in. Tested 401 responses, 400 validation, 404 for another owner, private list, CORS preflights, CRUD and a database failure. |
| SQL | Separately ran the migration with PostgreSQL 19 and PostgREST 16.6, two test identities and a local auth.uid() equivalent. Both owners could create and read their rows. Direct anonymous reads were denied. Direct cross-owner reads, edits and deletes affected no rows. Assigning another owner was denied. Confirmed the original rows were unchanged. |
| Browser | Chrome with the React build, Express, local PostgREST/PostgreSQL, supabase-js and an isolated Auth fixture. Tested registration, reload, sign-out, sign-in, create/edit/delete, restore 1GRZ chain B at 30°, and returning from the game with a draft. Checked the 375 px layout including the game. The final collection grouping and copy adjustments were checked by tests/build after this browser pass. |
| Game | Verified all 29 exploration pages and the encounter via accelerated input replay in Chromium on the production build. The route collected every boat with assistance off; its simulated time was 1,241.82 seconds for exploration plus 22.30 for the final encounter (4 falls). This is one scripted path, not a human completion estimate. Verified the three illustrations and ending texts via the unlocked menu. |
| Controls and saves | Tested two simulated touches together at 375 px, a jump and landing, pause, exit to React, reload, reopen and restore checkpoint 2 (zero-based) with boat 1. Tested the standalone HTML with networking off, keyboard controls, language switching, assist and reload. The site tests include four game checks for movement, checkpoints, storage and endings. |

The private test fixtures are not part of the deployed code. Run `npm test` in both folders to reproduce the included tests. For full service verification use the course's two-account attacker test.

**Pending:** hosted Supabase Auth, email settings and policies in your own database; production origins and both Vercel links in an incognito window; actual Classroom history, test credentials in Brightspace, final tier and oral walkthrough.
