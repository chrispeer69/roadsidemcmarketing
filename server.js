// Production server for Railway.
// Serves the built SPA from /dist and handles the stubbed inquiry endpoint.
//
// ── INTEGRATION POINT ─────────────────────────────────────────────────────────
// The POST /api/inquiry handler below is a STUB. It validates input, logs it, and
// appends it to data/inquiries.jsonl. To wire up real email/CRM delivery later,
// replace the body of `deliverInquiry()` with your provider call, e.g.:
//   - Email:  SendGrid / Postmark / AWS SES  (send to sales inbox)
//   - CRM:    HubSpot / Salesforce / Pipedrive create-contact + create-deal
//   - Slack:  incoming webhook to a #leads channel
// Keep the validation and response contract intact so the frontend needs no change.
// ──────────────────────────────────────────────────────────────────────────────

import express from 'express'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { appendFile, mkdir } from 'node:fs/promises'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000
const DIST_DIR = join(__dirname, 'dist')
const DATA_DIR = join(__dirname, 'data')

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

// STUB delivery: log + append to a local JSONL file. Replace for real email/CRM.
async function deliverInquiry(record) {
  console.log('[inquiry] received:', JSON.stringify(record))
  try {
    await mkdir(DATA_DIR, { recursive: true })
    await appendFile(join(DATA_DIR, 'inquiries.jsonl'), JSON.stringify(record) + '\n', 'utf8')
  } catch (err) {
    // Non-fatal: on ephemeral hosts the filesystem may be read-only.
    console.error('[inquiry] could not persist to disk:', err?.message)
  }
}

app.post('/api/inquiry', async (req, res) => {
  const { errors, clean } = validateInquiry(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, error: 'Validation failed.', errors })
  }

  const record = {
    ...clean,
    receivedAt: new Date().toISOString(),
    ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null,
    userAgent: req.headers['user-agent'] || null,
  }

  try {
    await deliverInquiry(record)
    return res.status(201).json({ ok: true })
  } catch (err) {
    console.error('[inquiry] delivery failed:', err)
    return res.status(500).json({ ok: false, error: 'Could not process your inquiry.' })
  }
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
