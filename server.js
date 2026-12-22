// Production server for Railway.
// Serves the built SPA from /dist and forwards inquiries to RoadsideMC.
//
// ── LEAD INTAKE ───────────────────────────────────────────────────────────────
// POST /api/inquiry validates the form and forwards it to the RoadsideMC intake
// function, where it becomes a row in partner_leads and appears under
// Admin -> Leads. From there it converts into a partner with their first user
// invited, so the path from "a dealership enquired" to "their book is loaded"
// is unbroken.
//
// Requires INQUIRY_ENDPOINT in the environment. Without it this endpoint fails
// loudly rather than accepting a lead it cannot deliver.
//
// INQUIRY_SECRET is optional. Intake sees these requests without an Origin
// header -- they come from this server, not a browser -- so when a secret is
// set on both sides it is what proves they came from here.
// ──────────────────────────────────────────────────────────────────────────────

import express from 'express'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000
const DIST_DIR = join(__dirname, 'dist')
// Set in Railway. Read at runtime, so a change needs a restart, not a rebuild.
const INQUIRY_ENDPOINT = process.env.INQUIRY_ENDPOINT
const INQUIRY_SECRET = process.env.INQUIRY_SECRET

app.disable('x-powered-by')
app.use(express.json({ limit: '32kb' }))

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[\d\s().-]{7,}$/
const MAX = { short: 200, message: 4000 }

function validateInquiry(body) {
  const errors = {}
  const v = (k) => (typeof body?.[k] === 'string' ? body[k].trim() : '')

  const name = v('name')
  const company = v('company')
  const role = v('role')
  const email = v('email')
  const phone = v('phone')
  const message = v('message')

  if (!name) errors.name = 'Name is required.'
  else if (name.length > MAX.short) errors.name = 'Name is too long.'
  if (!company) errors.company = 'Company is required.'
  else if (company.length > MAX.short) errors.company = 'Company is too long.'
  if (!role) errors.role = 'Role is required.'
  if (!email) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Email is invalid.'
  if (!phone) errors.phone = 'Phone is required.'
  else if (!PHONE_RE.test(phone)) errors.phone = 'Phone is invalid.'
  if (!message) errors.message = 'Message is required.'
  else if (message.length > MAX.message) errors.message = 'Message is too long.'

  return { errors, clean: { name, company, role, email, phone, message } }
}

// Leads go to RoadsideMC, which is the system that can actually act on them.
// This used to append to data/inquiries.jsonl -- Railway's filesystem is
// ephemeral, so that file did not survive a deploy and the write could fail
// outright. Somebody filled in the form and nobody ever heard about it.
async function deliverInquiry(record) {
  if (!INQUIRY_ENDPOINT) {
    // With intake unconfigured this log line is the only copy of the lead
    // that exists anywhere, so log the whole record.
    console.error('[inquiry] INQUIRY_ENDPOINT is not set - lead not recorded:', JSON.stringify(record))
    throw new Error('Lead intake is not configured')
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)

  try {
    const res = await fetch(INQUIRY_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(INQUIRY_SECRET ? { 'x-inquiry-secret': INQUIRY_SECRET } : {}),
      },
      body: JSON.stringify({ ...record, source: 'roadsidemc_marketing' }),
      signal: controller.signal,
    })

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      console.error('[inquiry] intake rejected the lead:', res.status, detail, JSON.stringify(record))
      throw new Error(`Intake responded ${res.status}`)
    }

    console.log('[inquiry] recorded:', record.email)
  } finally {
    clearTimeout(timeout)
  }
}

app.post('/api/inquiry', async (req, res) => {
  const { errors, clean } = validateInquiry(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, error: 'Validation failed.', errors })
  }

  const record = {
    ...clean,
    // Honeypot, forwarded untouched. Intake decides what a filled-in value
    // means, so the rule lives in one place rather than two.
    website: typeof req.body?.website === 'string' ? req.body.website : '',
    receivedAt: new Date().toISOString(),
    ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null,
    userAgent: req.headers['user-agent'] || null,
  }

  try {
    await deliverInquiry(record)
    return res.status(201).json({ ok: true })
  } catch (err) {
    // A form that says "thanks" and drops the lead is worse than one that
    // admits it failed, so this surfaces rather than swallowing.
    console.error('[inquiry] delivery failed:', err?.message)
    return res.status(502).json({
      ok: false,
      error: 'We could not send your enquiry just now. Please try again, or call us.',
    })
  }
})

// Printed QR codes and personal links (roadsidemc.com/p/<id>, /k/<id>) are served by the
// partner portal. The bare domain belongs to this site, so hand those paths straight over.
// The id is restricted to digits so this can never become an open redirect.
app.get(/^\/([pk])\/(\d{1,5})\/?$/, (req, res) => {
  res.redirect(302, `https://app.roadsidemc.com/${req.params[0]}/${req.params[1]}`)
})

app.get('/healthz', (_req, res) => res.status(200).json({ ok: true }))

// Static assets with sensible caching (hashed files are immutable).
app.use(
  express.static(DIST_DIR, {
    maxAge: '1h',
    setHeaders(res, path) {
      if (path.includes(`${join('/assets/')}`) || /\.[a-f0-9]{8,}\./.test(path)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      }
    },
  }),
)

// SPA fallback: every non-API route returns index.html so client routing works.
app.get('*', (_req, res) => {
  res.sendFile(join(DIST_DIR, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`RoadsideMC marketing site listening on port ${PORT}`)
})
