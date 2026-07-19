# SESSION 1 — DECISIONS LOG

Per CLAUDE.md: no questions asked. Conservative calls made and logged here.

## Stack / scaffold
- **Vite + React 18 + TS (strict) + Tailwind 3.** Matches CLAUDE.md tech stack. Scaffolded fresh
  by hand (no interactive `create-vite`) to avoid prompts and keep the tree minimal.
- **Tailwind 3.4 (not 4.x).** Stable, well-documented `@tailwind` + config workflow. Conservative.
- **React Router 6** added because mid-session requirement 11b introduced real routed pages
  (`/privacy`, `/terms`). Home is a single scroll page; hash links resolve across routes.

## Server / deploy
- **Express server (`server.js`)** serves the built SPA and hosts the stub inquiry API, with a
  `GET *` SPA fallback so `/privacy` and `/terms` deep-link correctly. Binds `process.env.PORT` for
  Railway.
- **`railway.json`** pins NIXPACKS build (`npm run build`) + start (`npm start`) + `/healthz`
  healthcheck. `.nvmrc` pins Node 20.
- Static assets served with long immutable cache for hashed files, short cache otherwise.

## Inquiry form
- **Stub handler** validates on client AND server (same rules), then logs + appends to
  `data/inquiries.jsonl`. Disk write is best-effort (wrapped in try/catch) because Railway's
  filesystem can be ephemeral/read-only — the request still succeeds.
- **Integration point documented** in a header comment block in `server.js` and in README (email /
  CRM / Slack). Frontend contract (`POST /api/inquiry` → `{ok:true}` / `400` with `errors`) is kept
  stable so real delivery can drop in without frontend changes.
- Added a **Role** field as a `<select>` (from the brief: capture role). Options are a conservative
  buyer-segment list; "Other" included.

## Design decisions (TowGrade)
- Palette in `tailwind.config.js`: canvas `#F8F8F8`, accent `#0052CC`, ink scale, hairline `#E4E4E4`.
  White cards, 1px borders, no shadows/gradients/purple/emoji.
- Serif = Georgia-class stack (no web-font fetch → faster load, matches "Georgia-class"). Body =
  Inter with system fallback; not self-hosted to avoid a render-blocking font request. Conservative.
- Uppercase blue eyebrow above every section via a shared `<Section>` primitive.
- **Marquee is the only animation.** CSS keyframe translateX(-50%) over a duplicated track for a
  seamless loop; pauses on hover; fully disabled under `prefers-reduced-motion`. A visually-hidden
  static list backs it for screen readers / no-JS.
- Section banding alternates canvas/white (`tone` prop) for rhythm without new colors.

## Legal / brand-safety
- Name band renders **plain text only** — no logos, no images, no trademarks styled as marks.
  Disclaimer rendered verbatim beneath.
- Legal pages carry "Draft — pending final legal review" + a closing attorney note, per 11b.
  Governing law Ohio / Franklin County venue as specified. "Last updated: July 19, 2026" (today).
- Contact email/phone are **placeholders** (`hello@roadsidemc.com`, `(614) 555-0100`) — flagged for
  swap before launch. 614 area code chosen to match the Ohio basis.

## SEO
- Full meta (title, description, canonical, OG, Twitter), JSON-LD Organization, `robots.txt`,
  `sitemap.xml`, semantic landmarks, skip link, lazy-friendly (no heavy media used).

## Accessibility
- WCAG AA: focus-visible rings, keyboard-operable nav/FAQ/form, `aria-*` on accordion + form errors,
  labelled inputs, error focus management, `role="alert"`/`status` for form states.

## Git / repo
- Target remote per user mid-session message: **`chrispeer69/roadsidemcmarketing`** (note: no hyphen),
  which supersedes the `roadsidemc-marketing` name in the brief/CLAUDE.md. Committed per section.
