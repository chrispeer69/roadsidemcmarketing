import { useState, type FormEvent } from 'react'
import { ROLE_OPTIONS } from '../data/site'

interface FormState {
  name: string
  company: string
  role: string
  email: string
  phone: string
  message: string
  /** Honeypot — no human sees it, so anything in it came from a script. */
  website: string
}

const EMPTY: FormState = {
  name: '',
  company: '',
  role: '',
  email: '',
  phone: '',
  message: '',
  website: '',
}

type Errors = Partial<Record<keyof FormState, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Loose phone check: at least 7 digits once separators are stripped.
const PHONE_RE = /^\+?[\d\s().-]{7,}$/

function validate(values: FormState): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.company.trim()) errors.company = 'Please enter your company.'
  if (!values.role.trim()) errors.role = 'Please select your role.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email.'
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.'
  else if (!PHONE_RE.test(values.phone.trim())) errors.phone = 'Please enter a valid phone number.'
  if (!values.message.trim()) errors.message = 'Please tell us a little about your needs.'
  return errors
}

const fieldBase =
  'mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-ink placeholder:text-ink-muted focus-visible:border-accent'

export default function InquiryForm() {
  const [values, setValues] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')

  function update<K extends keyof FormState>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setServerError('')
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      // Focus the first field with an error for keyboard users.
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementById(`field-${firstKey}`)?.focus()
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(data.error || 'Request failed')
      }
      setStatus('success')
      setValues(EMPTY)
    } catch (err) {
      setStatus('error')
      setServerError(
        err instanceof Error && err.message !== 'Request failed'
          ? err.message
          : 'Something went wrong sending your inquiry. Please try again or email us directly.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="card p-8 text-center" role="status" aria-live="polite">
        <h3 className="font-serif text-2xl font-semibold text-ink">Thank you — we've got it.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-soft">
          Your inquiry is in. A member of the RoadsideMC team will reach out shortly to talk through
          your program.
        </p>
        <button
          type="button"
          className="btn-secondary mt-6"
          onClick={() => setStatus('idle')}
        >
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 md:p-8" aria-label="Inquiry form">
      {/* Off-screen and hidden from assistive tech: only a bot fills this in. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
        value={values.website}
        onChange={(e) => update('website', e.target.value)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="field-name"
          label="Name"
          error={errors.name}
          value={values.name}
          onChange={(v) => update('name', v)}
          autoComplete="name"
        />
        <Field
          id="field-company"
          label="Company"
          error={errors.company}
          value={values.company}
          onChange={(v) => update('company', v)}
          autoComplete="organization"
        />

        <div>
          <label htmlFor="field-role" className="text-sm font-semibold text-ink">
            Role
          </label>
          <select
            id="field-role"
            value={values.role}
            onChange={(e) => update('role', e.target.value)}
            aria-invalid={!!errors.role}
            aria-describedby={errors.role ? 'err-role' : undefined}
            className={`${fieldBase} ${errors.role ? 'border-red-500' : 'border-hair'}`}
          >
            <option value="">Select…</option>
            {ROLE_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errors.role && (
            <p id="err-role" className="mt-1.5 text-sm text-red-600">
              {errors.role}
            </p>
          )}
        </div>

        <Field
          id="field-email"
          label="Email"
          type="email"
          error={errors.email}
          value={values.email}
          onChange={(v) => update('email', v)}
          autoComplete="email"
        />
        <Field
          id="field-phone"
          label="Phone"
          type="tel"
          error={errors.phone}
          value={values.phone}
          onChange={(v) => update('phone', v)}
          autoComplete="tel"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="field-message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="field-message"
          rows={4}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'err-message' : undefined}
          placeholder="Tell us about your book of business and what you're looking for."
          className={`${fieldBase} resize-y ${errors.message ? 'border-red-500' : 'border-hair'}`}
        />
        {errors.message && (
          <p id="err-message" className="mt-1.5 text-sm text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Request Information'}
        </button>
        <p className="text-xs text-ink-muted">
          We'll only use your details to respond to your inquiry.
        </p>
      </div>
    </form>
  )
}

interface FieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  autoComplete?: string
}

function Field({ id, label, value, onChange, error, type = 'text', autoComplete }: FieldProps) {
  const errId = `err-${id.replace('field-', '')}`
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={`${fieldBase} ${error ? 'border-red-500' : 'border-hair'}`}
      />
      {error && (
        <p id={errId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
