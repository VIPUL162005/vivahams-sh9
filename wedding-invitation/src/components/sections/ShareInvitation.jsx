import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const { groom, bride, dateDay, dateMonth, dateYear, venue, location, time } = WEDDING_CONFIG

const INVITE_TEXT = `You're invited to the wedding of ${groom} & ${bride}!\n\n📅 ${dateDay} ${dateMonth} ${dateYear}\n🕕 ${time}\n📍 ${venue}, ${location}\n\nJoin us to celebrate their special day.`

const SHARE_URL = typeof window !== 'undefined' ? window.location.href : ''

const ShareIcon = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const CHANNELS = [
  {
    label: 'WhatsApp',
    color: '#25D366',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" style={{ fill: 'var(--text-gold)' }} xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.534 5.857L.054 23.25a.75.75 0 00.916.916l5.393-1.48A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.92 0-3.72-.52-5.27-1.43l-.38-.22-3.94 1.03 1.05-3.83-.25-.4A9.964 9.964 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
      </svg>
    ),
    action: () => {
      const url = `https://wa.me/?text=${encodeURIComponent(INVITE_TEXT + '\n\n' + SHARE_URL)}`
      window.open(url, '_blank', 'noopener')
    },
  },
  {
    label: 'Email',
    color: 'var(--lotus-chip-bg)',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    action: () => {
      const subject = encodeURIComponent(`Wedding Invitation – ${groom} & ${bride}`)
      const body = encodeURIComponent(INVITE_TEXT + '\n\n' + SHARE_URL)
      window.location.href = `mailto:?subject=${subject}&body=${body}`
    },
  },
  {
    label: 'Copy Link',
    color: 'var(--lotus-chip-bg)',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
      </svg>
    ),
  },
]

export default function ShareInvitation({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(SHARE_URL)
    } catch {
      // fallback
      const el = document.createElement('textarea')
      el.value = SHARE_URL
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  async function nativeShare() {
    if (!navigator.share) return
    try {
      await navigator.share({ title: `${groom} & ${bride} Wedding`, text: INVITE_TEXT, url: SHARE_URL })
    } catch { /* user dismissed */ }
  }

  const hasNativeShare = typeof navigator !== 'undefined' && !!navigator.share

  return (
    <PageLayout index={index} title="Share Invitation" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 24px 60px',
        width: '100%',
        gap: isDesktop ? '32px' : '24px',
      }}>

        {/* Unified lotus paper card */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          borderRadius: '14px',
          background: 'var(--lotus-card-bg)',
          border: '1px solid var(--lotus-border)',
          boxShadow: 'var(--lotus-shadow)',
          padding: isDesktop ? '32px 36px' : '24px 20px',
        }}>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'var(--type-caption)',
            letterSpacing: '0.22em',
            color: 'var(--text-cream)',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          {WEDDING_CONFIG.shareSubtitle}
        </motion.p>

        {/* Invite card preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1], delay: 0.25 }}
          style={{
            width: '100%',
            maxWidth: 'var(--content-w-wide)',
            background: 'var(--lotus-paper)',
            border: '1px solid var(--lotus-border-soft)',
            borderRadius: '10px',
            padding: isDesktop ? '24px 28px' : '20px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div style={{ position: 'absolute', top: 8, left: 8, width: 10, height: 10, borderTop: '1px solid var(--lotus-pink)', borderLeft: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
          <div style={{ position: 'absolute', top: 8, right: 8, width: 10, height: 10, borderTop: '1px solid var(--lotus-pink)', borderRight: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
          <div style={{ position: 'absolute', bottom: 8, left: 8, width: 10, height: 10, borderBottom: '1px solid var(--lotus-pink)', borderLeft: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
          <div style={{ position: 'absolute', bottom: 8, right: 8, width: 10, height: 10, borderBottom: '1px solid var(--lotus-pink)', borderRight: '1px solid var(--lotus-pink)', opacity: 0.65 }} />

          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-overline)', letterSpacing: '0.28em', color: 'var(--text-cream)', textTransform: 'uppercase' }}>
            {WEDDING_CONFIG.shareInvitedLabel}
          </span>

          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-title)', fontWeight: '700', color: 'var(--text-gold)', letterSpacing: '0.1em' }}>
            {groom} & {bride}
          </div>

          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, var(--lotus-pink), transparent)' }} />

          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-body)', color: 'var(--text-cream)', letterSpacing: '0.1em' }}>
            {dateDay} {dateMonth} {dateYear}
          </span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-caption)', color: 'var(--text-cream)', letterSpacing: '0.12em' }}>
            {venue}, {location}
          </span>
        </motion.div>

        {/* Share buttons */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          {CHANNELS.map((ch, i) => (
            <motion.button
              key={ch.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: 0.1 * i }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={ch.label === 'Copy Link' ? copyLink : ch.action}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '14px 16px',
                background: 'var(--lotus-chip-bg)',
                border: '1px solid var(--lotus-border-soft)',
                borderRadius: '8px',
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--type-caption)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--text-gold)',
                cursor: 'pointer',
              }}
            >
              {ch.icon}
              <AnimatePresence mode="wait">
                {ch.label === 'Copy Link' && copied ? (
                  <motion.span key="copied" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
                    Copied!
                  </motion.span>
                ) : (
                  <motion.span key={ch.label} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
                    {ch.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ))}

          {/* Native share — only shown if browser supports it */}
          {hasNativeShare && (
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={nativeShare}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '14px 16px',
                background: 'var(--lotus-chip-bg)',
                border: '1px solid var(--lotus-border-soft)',
                borderRadius: '8px',
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--type-caption)',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--text-gold)',
                cursor: 'pointer',
              }}
            >
              <ShareIcon d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              {WEDDING_CONFIG.shareMoreOptions}
            </motion.button>
          )}
        </div>

        {/* Closing verse */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: 'var(--type-body)',
            fontStyle: 'italic',
            color: 'var(--text-cream)',
            textAlign: 'center',
            maxWidth: isDesktop ? '400px' : '92vw',
            lineHeight: '1.9',
          }}
        >
          {WEDDING_CONFIG.shareVerse}
        </motion.p>

        </div>{/* end unified lotus paper card */}

      </div>
    </PageLayout>
  )
}
