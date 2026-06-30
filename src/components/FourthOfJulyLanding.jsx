import { useState, useMemo, useEffect, useRef } from 'react'

/**
 * Fourth of July Neighborhood Guide - Lead Magnet Landing Page
 * The Carter Collective / Sold With Tara
 *
 * Fully client-side for now. Form submissions are validated, formatted,
 * saved to localStorage, and logged to the console so the data shape is
 * ready to wire into GoHighLevel in Phase 2.
 */

const STORAGE_KEY = 'tcc_fourth_of_july_leads'
const SOURCE = 'fourth-of-july-landing-page'
const GUIDE_URL =
  'https://www.soldwithtara.com/guides/fourth-of-july-neighborhoods.pdf'

const INTEREST_OPTIONS = [
  { value: 'Buyer', label: "I'm a Buyer" },
  { value: 'Seller', label: "I'm a Seller" },
  { value: 'Exploring', label: 'Just Exploring' },
]

// Friendly, on-brand preview copy shown once an interest is picked.
const INTEREST_PREVIEW = {
  Buyer:
    "Perfect. We'll send buyer resources and neighborhood guides tailored to where you want to land in South Florida.",
  Seller:
    "Great. We'll include what your neighborhood is worth right now, plus the spots buyers are loving this summer.",
  Exploring:
    "Love it. No pressure at all. We'll send the guide and a few of our favorite South Florida corners to dream on.",
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Format raw digits into (XXX) XXX-XXXX as the user types.
function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  const len = digits.length
  if (len === 0) return ''
  if (len < 4) return `(${digits}`
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

function validateField(name, value) {
  switch (name) {
    case 'name':
      return value.trim().length >= 2 ? '' : 'Please enter your full name'
    case 'email':
      return EMAIL_RE.test(value.trim())
        ? ''
        : 'Please enter a valid email address'
    case 'phone':
      return value.replace(/\D/g, '').length >= 10
        ? ''
        : 'Please enter a valid phone number'
    case 'interest':
      return value ? '' : 'Please select an option'
    default:
      return ''
  }
}

const INITIAL_FORM = { name: '', email: '', phone: '', interest: '' }

// Subtle, decorative flamingo. aria-hidden because it carries no info.
function Flamingo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M41.6 8.2c-4.9 0-8.9 4-8.9 8.9 0 2.2.8 4.2 2.1 5.7-2.4 1.6-4.4 3.8-5.8 6.4-2-3.1-5.4-5.4-9.4-6.1l-12.9-2.3a2 2 0 0 0-.7 3.9l12.9 2.3c4.4.8 7.6 4.6 7.6 9.1v1.2c0 .5 0 1-.1 1.5l-3.6 18.8a2 2 0 0 0 2 2.4h6.3a2 2 0 0 0 2-1.6l3.1-16.2c.7-3.6 2.9-6.7 6-8.6 4.4-2.6 7.1-7.3 7.1-12.5v-2.4c0-.2 0-.3-.1-.5a8.9 8.9 0 0 0-8.4-9.5h.3zm.1 4a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8z" />
    </svg>
  )
}

function CheckIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function Spinner({ className = '' }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 0 1 8-8V0C5.4 0 0 5.4 0 12h4z"
      />
    </svg>
  )
}

export default function FourthOfJulyLanding() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | done
  const [submitted, setSubmitted] = useState(null)
  const [showToast, setShowToast] = useState(false)
  const toastTimer = useRef(null)
  const formRef = useRef(null)

  // Every field passes its validator -> form is submittable.
  const isValid = useMemo(
    () => Object.keys(INITIAL_FORM).every((k) => !validateField(k, form[k])),
    [form],
  )

  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    const next = name === 'phone' ? formatPhone(value) : value
    setForm((f) => ({ ...f, [name]: next }))
    // Clear an existing error as soon as the field becomes valid again.
    if (touched[name] || errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, next) }))
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleSubmit(e) {
    e.preventDefault()

    // Validate everything and surface any errors.
    const nextErrors = {}
    for (const key of Object.keys(INITIAL_FORM)) {
      const msg = validateField(key, form[key])
      if (msg) nextErrors[key] = msg
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, phone: true, interest: true })

    if (Object.keys(nextErrors).length > 0) {
      // Focus the first invalid field for keyboard + screen reader users.
      const firstInvalid = Object.keys(INITIAL_FORM).find((k) => nextErrors[k])
      formRef.current
        ?.querySelector(`[name="${firstInvalid}"]`)
        ?.focus()
      return
    }

    setStatus('submitting')

    // Simulated network delay for UX feedback. Swap for the GHL webhook later.
    setTimeout(() => {
      const record = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        interest: form.interest,
        submittedAt: new Date().toISOString(),
        source: SOURCE,
      }

      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
        existing.push(record)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
      } catch (err) {
        // Storage can fail (private mode, quota). Never block the thank-you state.
        console.warn('Could not save lead to localStorage:', err)
      }

      // Ready for GHL integration testing.
      console.log('[Lead captured]', record)

      setSubmitted(record)
      setStatus('done')
      setShowToast(true)
      clearTimeout(toastTimer.current)
      toastTimer.current = setTimeout(() => setShowToast(false), 4000)
    }, 3000)
  }

  function resetForm() {
    setForm(INITIAL_FORM)
    setErrors({})
    setTouched({})
    setSubmitted(null)
    setStatus('idle')
    setShowToast(false)
  }

  const firstName = submitted?.name?.trim().split(/\s+/)[0] || 'friend'

  return (
    <div className="min-h-dvh bg-white font-sans text-body-gray antialiased">
      {/* HERO */}
      <header className="relative overflow-hidden bg-ink text-white">
        {/* Subtle flamingo watermark, bottom-right of hero */}
        <Flamingo className="pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 text-white/10 sm:h-64 sm:w-64" />
        {/* Hot pink accent shape behind the headline */}
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-hot-pink/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-1.5 w-full bg-gradient-to-r from-hot-pink via-aqua to-deep-green" />

        <div className="relative mx-auto max-w-3xl px-5 py-16 text-center sm:py-24">
          <span className="mb-5 inline-block rounded-full bg-hot-pink/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-aqua sm:text-sm">
            Free South Florida Guide
          </span>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            Celebrate Like a Local
            <span className="mt-2 block text-hot-pink">
              Your Fourth of July Neighborhood Guide Inside
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">
            Discover the best neighborhoods to watch fireworks, plus insider
            real estate insights for each area.
          </p>
          <button
            type="button"
            onClick={scrollToForm}
            className="mt-9 inline-flex min-h-[52px] items-center justify-center rounded-cta bg-hot-pink px-9 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-hot-pink/30 transition hover:bg-hot-pink/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-aqua/60 active:scale-[0.98] sm:text-base"
          >
            Get My Free Neighborhood Guide
          </button>
          <p className="mt-4 text-xs text-gray-300 sm:text-sm">
            100% Free. No spam. Unsubscribe anytime.
          </p>
        </div>
      </header>

      <main>
        {/* BENEFITS */}
        <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {[
              {
                title: 'Know the Best Neighborhoods',
                sub: 'Parking, timing, crowd levels, all mapped out.',
              },
              {
                title: 'Discover Where You Want to Live',
                sub: 'Real estate insights for each area in South Florida.',
              },
              {
                title: 'Local Insider Knowledge',
                sub: 'From The Carter Collective, South Florida real estate experts.',
              },
            ].map((b) => (
              <div key={b.title} className="text-center sm:text-left">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-deep-green/10 text-deep-green sm:mx-0">
                  <Flamingo className="h-6 w-6 text-hot-pink" />
                </div>
                <h2 className="text-lg font-bold text-hot-pink sm:text-xl">
                  {b.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body-gray sm:text-base">
                  {b.sub}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FORM */}
        <section
          ref={formRef}
          className="scroll-mt-6 bg-soft-gray px-5 py-14 sm:py-20"
        >
          <div className="mx-auto w-full max-w-xl lg:max-w-2xl">
            <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-form sm:p-10">
              {/* faint flamingo in the form corner */}
              <Flamingo className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 text-hot-pink/5" />

              <div className="relative">
                <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl">
                  Get Your Free Guide
                </h2>
                <p className="mt-2 text-center text-sm text-body-gray sm:text-base">
                  Tell us where to send it. It lands in your inbox in minutes.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <Field
                    label="Name"
                    name="name"
                    type="text"
                    value={form.name}
                    error={errors.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="name"
                    placeholder="Jane Smith"
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="jane@example.com"
                  />
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    error={errors.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="(954) 123-4567"
                  />

                  {/* Interest dropdown */}
                  <div>
                    <label
                      htmlFor="interest"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Interest <span className="text-hot-pink">*</span>
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-required="true"
                      aria-invalid={!!errors.interest}
                      aria-describedby={
                        errors.interest ? 'interest-error' : undefined
                      }
                      className={`min-h-[48px] w-full rounded-xl border bg-white px-3 text-base text-ink outline-none transition focus:border-hot-pink focus:ring-2 focus:ring-hot-pink/30 ${
                        errors.interest ? 'border-red-500' : 'border-gray-300'
                      } ${form.interest ? '' : 'text-gray-400'}`}
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      {INTEREST_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {errors.interest && (
                      <p
                        id="interest-error"
                        role="alert"
                        className="mt-1.5 text-sm font-medium text-red-600"
                      >
                        {errors.interest}
                      </p>
                    )}
                  </div>

                  {/* Interest-based preview */}
                  {form.interest && !errors.interest && (
                    <div className="animate-fade-in rounded-xl border-l-4 border-aqua bg-aqua/10 px-4 py-3 text-sm text-deep-green">
                      {INTEREST_PREVIEW[form.interest]}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!isValid || status === 'submitting'}
                    className="flex min-h-[52px] w-full items-center justify-center rounded-cta bg-hot-pink px-6 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-hot-pink/30 transition hover:bg-hot-pink/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-hot-pink/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none sm:text-base"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Spinner className="mr-2 h-5 w-5" />
                        Sending...
                      </>
                    ) : (
                      'Send Me the Guide'
                    )}
                  </button>

                  <p className="text-center text-xs text-gray-500">
                    We respect your privacy. Your info is safe with us.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative bg-ink px-5 py-12 text-center text-gray-300">
        <div className="absolute left-0 top-0 h-1 w-full bg-hot-pink" />
        <div className="mx-auto max-w-2xl">
          <p className="font-display text-2xl font-bold text-white">
            The Carter Collective
          </p>
          <p className="mt-1 text-sm uppercase tracking-widest text-aqua">
            South Florida Luxury Real Estate
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-1 text-sm sm:flex-row sm:gap-3">
            <a
              href="mailto:hello@soldwithtara.com"
              className="transition hover:text-hot-pink"
            >
              hello@soldwithtara.com
            </a>
            <span className="hidden text-gray-600 sm:inline">|</span>
            <a
              href="tel:+19544081719"
              className="transition hover:text-hot-pink"
            >
              (954) 408-1719
            </a>
          </div>
          <div className="mt-5 flex items-center justify-center gap-4">
            <a
              href="https://instagram.com/soldwithtara"
              aria-label="Instagram"
              className="text-gray-400 transition hover:text-hot-pink"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.3-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z" />
              </svg>
            </a>
            <a
              href="https://facebook.com/soldwithtara"
              aria-label="Facebook"
              className="text-gray-400 transition hover:text-hot-pink"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
              </svg>
            </a>
          </div>
          <p className="mt-6 text-xs text-gray-500">
            Your information is never shared.
          </p>
        </div>
      </footer>

      {/* THANK YOU MODAL */}
      {status === 'done' && submitted && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thankyou-title"
          onClick={resetForm}
        >
          <div
            className="animate-pop-in relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <Flamingo className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 text-hot-pink/5" />
            <button
              type="button"
              onClick={resetForm}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-deep-green text-white">
                <CheckIcon className="h-8 w-8" />
              </div>
              <h2
                id="thankyou-title"
                className="mt-5 font-display text-2xl font-bold text-ink sm:text-3xl"
              >
                Thanks, {firstName}!
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body-gray sm:text-base">
                Your neighborhood guide is on its way to{' '}
                <span className="font-semibold text-deep-green">
                  {submitted.email}
                </span>
                . Check your inbox in the next 5 minutes.
              </p>

              <a
                href={GUIDE_URL}
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-cta bg-hot-pink px-6 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-hot-pink/30 transition hover:bg-hot-pink/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-hot-pink/40"
              >
                Download the Guide Now
              </a>

              <div className="mt-6 rounded-2xl bg-soft-gray p-4 text-left">
                <p className="text-sm leading-relaxed text-body-gray">
                  In the meantime, reply{' '}
                  <span className="font-bold text-hot-pink">YES</span> to our
                  text to set up a quick chat about your favorite neighborhoods.
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  We will follow up via phone and text at {submitted.phone}.
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="mt-5 text-sm font-semibold text-deep-green underline-offset-2 transition hover:underline"
              >
                Back to guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS TOAST */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-deep-green px-5 py-3 text-sm font-medium text-white shadow-xl sm:left-auto sm:right-6 sm:translate-x-0"
        >
          <Flamingo className="h-5 w-5 shrink-0 text-aqua" />
          Thanks! Check your email in 5 minutes.
        </div>
      )}
    </div>
  )
}

// Reusable labeled text input with inline error handling.
function Field({ label, name, error, ...props }) {
  const errorId = `${name}-error`
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-semibold text-ink"
      >
        {label} <span className="text-hot-pink">*</span>
      </label>
      <input
        id={name}
        name={name}
        required
        aria-required="true"
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`min-h-[48px] w-full rounded-xl border bg-white px-3 text-base text-ink outline-none transition placeholder:text-gray-400 focus:border-hot-pink focus:ring-2 focus:ring-hot-pink/30 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
        {...props}
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-sm font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  )
}
