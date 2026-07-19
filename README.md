# RoadsideMC — Marketing Site

Public B2B marketing/sales website for [roadsidemc.com](https://roadsidemc.com). Sells the
white-label roadside program to business buyers: insurers, OEMs, dealers, buy-here-pay-here finance,
and fleets.

Presented by CONVINI, Inc. · Powered by Blue Collar AI, Inc.

## Stack

- **React 18 + TypeScript (strict) + Vite 5**
- **Tailwind CSS 3** — TowGrade aesthetic (editorial, Bloomberg-clean)
- **React Router 6** — home + `/privacy` + `/terms`
- **Express** — production server: serves the SPA + stubbed inquiry API

## Develop

```bash
npm install
npm run dev        # Vite dev server on :5173 (proxies /api -> :3000)
node server.js     # run the API server on :3000 in a second terminal
```

## Build & run (production)

```bash
npm run build      # tsc + vite build -> dist/
npm start          # Express serves dist/ and /api on $PORT (default 3000)
```

## Deploy (Railway)

`railway.json` is included. Railway (NIXPACKS):

1. `npm install`
2. `npm run build`
3. `npm start` — binds `process.env.PORT`

Healthcheck: `/healthz`.

## Inquiry form — integration point

The inquiry form posts to `POST /api/inquiry`. The handler in `server.js` is a **stub**: it
validates (client + server), logs the record, and appends it to `data/inquiries.jsonl`.

To wire real delivery, replace the body of `deliverInquiry()` in `server.js` with an email
(SendGrid/Postmark/SES), CRM (HubSpot/Salesforce), or Slack webhook call. Keep the request/response
contract so the frontend needs no change. See the comment block at the top of `server.js`.

## Content

All marketing copy is final and lives verbatim in `src/data/site.ts`. Legal pages are **drafts
pending attorney review** (`src/pages/Privacy.tsx`, `src/pages/Terms.tsx`).
