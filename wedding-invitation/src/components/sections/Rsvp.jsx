import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const FIELD_STYLE = (isDesktop) => ({
  width: '100%',
  background: 'var(--lotus-chip-bg)',
  border: '1px solid var(--lotus-border-soft)',
  borderRadius: '8px',
  padding: '14px 16px',
  fontFamily: 'var(--font-heading)',
  fontSize: 'var(--type-body)',
  color: 'var(--gold)',
  letterSpacing: '0.06em',
  outline: 'none',
  transition: 'border-color 0.2s',
})

const LABEL_STYLE = {
  fontFamily: 'var(--font-heading)',
  fontSize: 'var(--type-overline)',
  letterSpacing: '0.28em',
  color: 'var(--text-gold)',
  textTransform: 'uppercase',
}

// How many times to retry a failed submission before showing error
const MAX_RETRIES = 2
const RETRY_DELAY_MS = 1200

async function submitRsvp(payload) {
  let lastError
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (attempt > 0) await new Promise(r => setTimeout(r, RETRY_DELAY_MS * attempt))
    try {
      const res = await fetch(WEDDING_CONFIG.rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000), // 10s timeout
      })
      if (!res.ok) {
        const detail = await res.text().catch(() => res.statusText)
        throw new Error(`Server error ${res.status}: ${detail}`)
      }
      return await res.json()
    } catch (err) {
      lastError = err
      // Don't retry on client-side validation errors (4xx)
      if (err.message?.startsWith('Server error 4')) break
    }
  }
  throw lastError
}

export default function Rsvp({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [form, setForm] = useState({ name: '', phone: '', email: '', attending: null, guests: '1', message: '' })
  const [focused, setFocused] = useState(null)

  // 'idle' | 'submitting' | 'success' | 'error'
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')
    setErrorMsg('')

    const payload = {
      wedding_id: WEDDING_CONFIG.weddingId,
      groom:      WEDDING_CONFIG.groom,
      bride:      WEDDING_CONFIG.bride,
      name:       form.name.trim(),
      phone:      form.phone.trim() || null,
      email:      form.email.trim() || null,
      attending:  form.attending,
      guests:     form.attending ? form.guests : null,
      message:    form.message.trim() || null,
    }

    try {
      await submitRsvp(payload)
      setStatus('success')
    } catch (err) {
      console.error('[RSVP]', err)
      setStatus('error')
      setErrorMsg(
        navigator.onLine
          ? 'Something went wrong. Please try again.'
          : 'No internet connection. Please check your network and try again.'
      )
    }
  }

  function handleRetry() {
    setStatus('idle')
    setErrorMsg('')
  }

  function handleReset() {
    setForm({ name: '', phone: '', email: '', attending: null, guests: '1', message: '' })
    setStatus('idle')
    setErrorMsg('')
  }

  const canSubmit = form.name.trim() && form.attending !== null && status !== 'submitting'

  return (
    <PageLayout index={index} title="RSVP" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 24px 60px',
        width: '100%',
      }}>
        {/* Paper card */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          borderRadius: '14px',
          overflow: 'hidden',
          background: 'var(--lotus-card-bg)',
          border: '1px solid var(--lotus-border)',
          boxShadow: 'var(--lotus-shadow)',
          padding: '32px 28px 36px',
        }}>
        <AnimatePresence mode="wait">

          {/* ── Success ───────────────────────────────────────── */}
          {status === 'success' && (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '20px',
                textAlign: 'center',
                paddingTop: '40px',
              }}
            >
              <div style={{
                width: isDesktop ? '72px' : '56px',
                height: isDesktop ? '72px' : '56px',
                borderRadius: '50%',
                border: '1px solid var(--lotus-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--lotus-chip-bg)',
              }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>

              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-title)', fontWeight: '700', color: 'var(--text-gold)', letterSpacing: '0.1em' }}>
                Thank You
              </div>

              <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, var(--lotus-pink), transparent)' }} />

              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--type-body)', fontStyle: 'italic', color: 'var(--text-cream)', lineHeight: '1.9', maxWidth: '320px' }}>
                {form.attending
                  ? `We're delighted you'll be joining us. See you on ${WEDDING_CONFIG.dateDay} ${WEDDING_CONFIG.dateMonth}!`
                  : "We'll miss you dearly. Thank you for letting us know."}
              </p>

              <button
                onClick={handleReset}
                style={{
                  marginTop: '8px',
                  background: 'transparent',
                  border: '1px solid var(--lotus-border-soft)',
                  borderRadius: '20px',
                  padding: '6px 20px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '9px',
                  letterSpacing: '0.24em',
                  color: 'var(--text-cream)',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                }}
              >
                Edit Response
              </button>
            </motion.div>
          )}

          {/* ── Error ─────────────────────────────────────────── */}
          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '20px',
                textAlign: 'center',
                paddingTop: '40px',
              }}
            >
              <div style={{
                width: isDesktop ? '72px' : '56px',
                height: isDesktop ? '72px' : '56px',
                borderRadius: '50%',
                border: '1px solid var(--lotus-border-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--lotus-chip-bg)',
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>

              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-subhead)', color: 'var(--text-gold)', letterSpacing: '0.1em' }}>
                Submission Failed
              </div>

              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--type-body)', color: 'var(--text-cream)', lineHeight: '1.8', maxWidth: '300px' }}>
                {errorMsg}
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  onClick={handleRetry}
                  style={{
                    background: 'var(--lotus-pink-soft)',
                    border: '1px solid rgba(217,139,164,0.34)',
                    borderRadius: '20px',
                    padding: '8px 22px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '9px',
                    letterSpacing: '0.24em',
                    color: 'var(--text-gold)',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                  }}
                >
                  Try Again
                </button>
                <button
                  onClick={handleReset}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--lotus-border-soft)',
                    borderRadius: '20px',
                    padding: '8px 22px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '9px',
                    letterSpacing: '0.24em',
                    color: 'var(--text-cream)',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                  }}
                >
                  Reset Form
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Form ──────────────────────────────────────────── */}
          {(status === 'idle' || status === 'submitting') && (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onSubmit={handleSubmit}
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: isDesktop ? '24px' : '20px',
              }}
            >
              {/* Deadline note */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--type-caption)',
                  letterSpacing: '0.2em',
                  color: 'var(--text-cream)',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                }}
              >
                Kindly respond by {WEDDING_CONFIG.rsvpDeadline}
              </motion.p>

              {/* Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={LABEL_STYLE}>Your Name</span>
                <input
                  required
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  disabled={status === 'submitting'}
                  style={{
                    ...FIELD_STYLE(isDesktop),
                        borderColor: focused === 'name' ? 'var(--lotus-pink)' : 'var(--lotus-border-soft)',
                  }}
                />
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={LABEL_STYLE}>Phone <span style={{ opacity: 0.5 }}>(optional)</span></span>
                <input
                  type="tel"
                  placeholder="Your phone number"
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  onFocus={() => setFocused('phone')}
                  onBlur={() => setFocused(null)}
                  disabled={status === 'submitting'}
                  style={{
                    ...FIELD_STYLE(isDesktop),
                    borderColor: focused === 'phone' ? 'var(--lotus-pink)' : 'var(--lotus-border-soft)',
                  }}
                />
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={LABEL_STYLE}>Email <span style={{ opacity: 0.5 }}>(optional)</span></span>
                <input
                  type="email"
                  placeholder="Your email address"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  disabled={status === 'submitting'}
                  style={{
                    ...FIELD_STYLE(isDesktop),
                    borderColor: focused === 'email' ? 'var(--lotus-pink)' : 'var(--lotus-border-soft)',
                  }}
                />
              </div>

              {/* Attendance toggle */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={LABEL_STYLE}>Will You Attend?</span>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {[true, false].map(val => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => set('attending', val)}
                      disabled={status === 'submitting'}
                      style={{
                        flex: 1,
                        padding: isDesktop ? '12px 0' : '10px 0',
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'var(--type-caption)',
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        borderRadius: '6px',
                        cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                        background: form.attending === val ? 'var(--lotus-pink-soft)' : 'var(--lotus-chip-bg)',
                        border: form.attending === val ? '1px solid rgba(217,139,164,0.38)' : '1px solid var(--lotus-border-soft)',
                        color: form.attending === val ? 'var(--text-gold)' : 'var(--text-cream)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {val ? 'Joyfully Accepts' : 'Regretfully Declines'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest count — only if attending */}
              <AnimatePresence>
                {form.attending === true && (
                  <motion.div
                    key="guests"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <span style={LABEL_STYLE}>Number of Guests</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {['1', '2', '3', '4', '5+'].map(n => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => set('guests', n)}
                          disabled={status === 'submitting'}
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'var(--type-caption)',
                            cursor: status === 'submitting' ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s',
                            background: form.guests === n ? 'var(--lotus-pink-soft)' : 'var(--lotus-chip-bg)',
                            border: form.guests === n ? '1px solid rgba(217,139,164,0.38)' : '1px solid var(--lotus-border-soft)',
                            color: form.guests === n ? 'var(--text-gold)' : 'var(--text-gold)',
                          }}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={LABEL_STYLE}>A Message for the Couple <span style={{ opacity: 0.5 }}>(optional)</span></span>
                <textarea
                  rows={isDesktop ? 3 : 2}
                  placeholder="Wishes, blessings, or a note…"
                  value={form.message}
                  onChange={e => set('message', e.target.value)}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  disabled={status === 'submitting'}
                  style={{
                    ...FIELD_STYLE(isDesktop),
                    resize: 'none',
                    borderColor: focused === 'message' ? 'var(--lotus-pink)' : 'var(--lotus-border-soft)',
                  }}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={!canSubmit}
                whileHover={canSubmit ? { scale: 1.02 } : {}}
                whileTap={canSubmit ? { scale: 0.98 } : {}}
                style={{
                  width: '100%',
                  padding: isDesktop ? '14px 0' : '12px 0',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--type-caption)',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  borderRadius: '6px',
                  cursor: canSubmit ? 'pointer' : 'not-allowed',
                  transition: 'background 0.2s, border-color 0.2s, color 0.2s',
                  background: canSubmit ? 'var(--lotus-pink-soft)' : 'var(--lotus-chip-bg)',
                  border: canSubmit ? '1px solid rgba(217,139,164,0.38)' : '1px solid var(--lotus-border-soft)',
                  color: canSubmit ? 'var(--text-gold)' : 'var(--text-cream-dim)',
                  opacity: canSubmit ? 1 : 0.5,
                  marginTop: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                {status === 'submitting' ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block', width: 14, height: 14, border: '2px solid var(--lotus-border-soft)', borderTopColor: 'var(--text-gold)', borderRadius: '50%' }}
                    />
                    Sending…
                  </>
                ) : (
                  'Send RSVP'
                )}
              </motion.button>
            </motion.form>
          )}

        </AnimatePresence>
        </div>
      </div>
    </PageLayout>
  )
}
