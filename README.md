# Mini Morning Brief

A small full-stack app. You sign up, add stocks to a watchlist, and it shows a short, **fact-only** brief for each stock: price, day change, volume, flags, and one plain sentence. It never says buy, sell or hold.

The project has two folders: `backend/` (API) and `frontend/` (website). This README is the same in both.

## What it does
1. Loads sample end-of-day price data (CSV) into PostgreSQL.
2. Calculates facts for each watched stock: close, day change %, volume ratio, 20-day high and low.
3. Raises flags from written rules:
   - **Large move** (critical): day change of 5% or more
   - **Notable move** (caution): 2% to under 5%
   - **Volume spike** (caution): volume is 2x the 20-day average or more
   - **New 20-day high / low** (info)
4. Shows one card per stock, sorted by most serious flag first. A stock with fewer than 21 trading days shows "Not enough history".

## Tech used
| Part | Tools |
|---|---|
| Backend | NestJS, TypeScript, `pg` (plain SQL), bcrypt, jsonwebtoken |
| Database | PostgreSQL (Supabase), SQL migration files |
| Import job | Node.js script |
| Frontend | Next.js, React, TypeScript, Redux Toolkit, axios, Tailwind, shadcn/ui |
| Tests | Vitest |
| Hosting | Vercel (frontend and backend) |

## Approach
- **Brief engine = plain functions.** `backend/src/brief/brief.engine.ts` takes price rows and a date and returns the facts, flags and sentence. It has no database code, so it is easy to test. The sentence comes from a template, not AI.
- **Safe import.** `backend/src/db/import.ts` can run many times without duplicates (`UNIQUE (symbol, date)` + `ON CONFLICT DO NOTHING`).
- **Bad rows are skipped, not fixed.** Guessing a missing or negative value would put made-up numbers in a factual brief. Each skipped row is logged with its reason. The sample file has 4: a missing volume, a duplicate, a fake date (`2026-13-01`) and impossible prices.
- **Migrations, not manual tables.** Numbered `.sql` files in `backend/migrations/`, run with `npm run migrate`.
- **Login.** Email and password; passwords are hashed with bcrypt and login returns a JWT. Each user has their own watchlist.
- **Validation by hand.** Clear errors: 400 bad input, 401 not logged in, 404 unknown symbol or no data for a date, 409 duplicate.

## API (all under `/api`)
`POST /auth/signup` · `POST /auth/login` · `GET /instruments` · `GET /watchlist` · `POST /watchlist` · `DELETE /watchlist/:symbol` · `GET /brief?date=YYYY-MM-DD`

## Run it locally
You need Node.js 22+ and a PostgreSQL database.
```
cd backend
cp .env.example .env      # fill in the database details and JWT_SECRET
npm install
npm run migrate           # create tables
npm run import-data       # load the CSV
npm run start:dev         # API on http://localhost:4000/api

cd frontend
cp .env.example .env.local
npm install
npm run dev               # website on http://localhost:3000
```
Run the tests: `cd backend && npm test`

## Trade-offs and next steps
- The login token is kept in `localStorage`; an httpOnly cookie would be safer.
- No Docker file yet; setup is the manual steps above.
- With more time: API tests, a sector summary, and caching the brief.
