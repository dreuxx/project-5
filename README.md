# RNA in 3D · My molecular notebook

CSC 436 · Project 5 · Track A (Row Level Security)

Explore an RNA fold, pick a chain and save what you see. Every observation includes the PDB code, chain, angle and highlight. Open **My structures** to group your notes and restore your latest view for each molecule.

**Production site:** pending — replace with the short Vercel site URL.

**Production API:** pending — replace with the short Vercel API URL.

**Health:** append `/health` to the API URL. These two deployments have to be verified before claiming Gold.

## What is private?

The notebook is **private to read and write**. Visitors can use the viewer, reference archive and game. Sign in to create, view, search, update or remove your own entries. The primary application data is your notebook, served by Express. RCSB provides optional scientific reference data, not accounts or storage.

- `site/`: React, Vite and supabase-js. Email and password go to Supabase Auth. The app restores the session with `getSession()`, subscribes to `onAuthStateChange()` and clears the previous user's workspace on an account change.
- `api/`: Express 5 and TypeScript. Each notebook request sends a bearer token. Middleware calls `auth.getUser(token)` before parsing the protected request body. No login or invalid token: 401. A missing or inaccessible note: 404.
- Only the Auth verifier uses the server secret. Each database client uses the **publishable key and the current user's token**. The API stamps `user_id` from the verified identity and rejects owner fields in the body. PostgreSQL independently enforces SELECT, INSERT, UPDATE and DELETE policies with `auth.uid()`. The only editable column is `note`.
- `CORS_ORIGINS` is a comma-separated list of exact browser origins. CORS is not login. The database and API enforce access even for clients that do not use CORS.

## Run locally

Use Node.js 24 and a Supabase project with email/password authentication enabled. Run [the migration](api/supabase/migrations/001_private_notebook.sql) once in the SQL Editor. It creates `public.notebook_entries` without changing the shared Project 4 table. No shared entries are copied, since they have no verified owner.

In each folder copy `.env.example` to `.env` and set the variables below. Keep both clients on the same Supabase project. Do not commit `.env` files.

| Location | Variables |
| --- | --- |
| site | `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` |
| api | `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `CORS_ORIGINS`; `PORT` is optional for local development |

Use the API origin without a path in `VITE_API_URL`. Use the same public key on both ends. All VITE values are public. The secret belongs on the API only.

```bash
# Terminal 1, from this repository
cd api
npm ci
npm run dev
```

```bash
# Terminal 2, from this repository
cd site
npm ci
npm run dev
```

Open http://localhost:5173 and check http://localhost:3001/health. Without configuration the public examples and the game still run locally, but the notebook requires Supabase. If email confirmation is enabled, follow the confirmation link before signing in.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` or `/api/health` | Public process check; not a database test |
| GET | `/api/observations` | My notes, newest first; optional `?pdb=1EHZ` |
| POST | `/api/observations` | Save a view and text; returns 201 |
| GET | `/api/observations/:id` | Read my note |
| PATCH | `/api/observations/:id` | Change only my text |
| DELETE | `/api/observations/:id` | Remove my note |

See [request examples](api/requests.http). Invalid input is 400; a body over 16 KB is 413. Notebook reads and writes require authentication, including single-record reads. A note is 1–240 characters. Rotation is an integer between −180 and 180.

## Checks and deployment

In `api` run `npm run typecheck` and `npm test`. In `site` run `npm test` and `npm run build`. The HTTP suite uses local test doubles. Live identity, CORS and database checks still require two test users.

Deploy each folder as a separate Vercel project with `npx vercel --prod` from that folder after setting its production variables. Redeploy the API after adding the live site's origin to its allow list. Set the Supabase Site URL to the site domain and check the final deployment in a private window. See the [local checks](docs/CHECKS.md).

## Hidden story

Select the small orange fox by the tRNA illustration. **Tomorrow, the Sea / Mañana, el mar** opens on demand and leaves your note draft in React. The adventure runs in Canvas without a login or network calls. Use A/D or the arrows to move, hold Space to glide, release to land, and press again for a second jump starting in the forest. In the storm, X or Shift dashes through ink. Pause with Escape or P. On phones, use two fingers. The map shows unlocked pages and collected boats. The optional assist setting prevents ink damage and holds leaves in place.

The 30 pages include a three-part encounter with Smudge. The browser stores lantern checkpoints, boats, completed pages and preferences locally, separately from the authenticated notebook. Progress belongs to that browser and origin; it is shared by anyone playing there. A standalone copy has a separate save. To create one, run `node tools/export-game.mjs ../Manana-el-mar.html` from `site` with an unused output filename. See [the game guide](docs/JUEGO.md).

## Sources

The three example folds use C4′ positions and metadata for [1EHZ](https://www.rcsb.org/structure/1EHZ), [1TRA](https://www.rcsb.org/structure/1TRA) and [1GRZ](https://www.rcsb.org/structure/1GRZ) from RCSB PDB. Coordinates are centered per chain for display. Search can load other RNA records from RCSB. The game is an original paper-cut illustration drawn in Canvas.

Implementation references: [Supabase Auth](https://supabase.com/docs/reference/javascript/auth-getuser), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [API keys](https://supabase.com/docs/guides/getting-started/api-keys), [Express on Vercel](https://vercel.com/docs/frameworks/backend/express).
