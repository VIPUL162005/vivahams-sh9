import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const EVENTS = WEDDING_CONFIG.events

function getEventTimeLeft(dateStr, timeStr) {
  // Try to parse "9:00 AM" from the time string
  const startTime = timeStr?.split('–')[0]?.trim() || ''
  const dt = new Date(`${dateStr} ${startTime}`)
  const diff = isNaN(dt) ? new Date(dateStr) - Date.now() : dt - Date.now()
  if (diff <= 0) return null
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours   = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

function EventCountdown({ date, time }) {
  const [tl, setTl] = useState(() => getEventTimeLeft(date, time))
  useEffect(() => {
    const id = setInterval(() => setTl(getEventTimeLeft(date, time)), 1000)
    return () => clearInterval(id)
  }, [date, time])

  if (!tl) return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-overline)', color: 'var(--text-gold)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Today!
      </span>
    </div>
  )

  const units = tl.days > 0
    ? [{ v: tl.days, l: 'D' }, { v: tl.hours, l: 'H' }, { v: tl.minutes, l: 'M' }]
    : [{ v: tl.hours, l: 'H' }, { v: tl.minutes, l: 'M' }, { v: tl.seconds, l: 'S' }]

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
      {units.map(({ v, l }, i) => (
        <div key={l} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'var(--lotus-chip-bg)',
            border: '1px solid var(--lotus-border-soft)',
            borderRadius: '4px',
            padding: '3px 6px',
            minWidth: '32px',
          }}>
            {/* corner accents */}
            <div style={{ position: 'relative', width: '100%' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(13px, 3.5vw, 16px)', fontWeight: '700', color: 'var(--text-gold)', lineHeight: 1, display: 'block', textAlign: 'center' }}>
                {String(v).padStart(2, '0')}
              </span>
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '7px', letterSpacing: '0.18em', color: 'var(--text-cream)', textTransform: 'uppercase', opacity: 0.78 }}>
              {l}
            </span>
          </div>
          {i < units.length - 1 && (
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', color: 'var(--lotus-pink)', lineHeight: 1, marginBottom: '8px' }}>:</span>
          )}
        </div>
      ))}
    </div>
  )
}

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>
)

const PinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)

export default function EventsTimeline({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <PageLayout index={index} title="Events Timeline" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '16px 24px 60px',
        width: '100%',
        gap: '40px',
      }}>
        {EVENTS.map((event, i) => (
          <motion.div
            key={event.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 * i }}
            style={{
              width: '100%',
              maxWidth: 'var(--content-w-wide)',
              borderRadius: '14px',
              overflow: 'hidden',
              background: 'var(--lotus-card-bg)',
              border: '1px solid var(--lotus-border)',
              boxShadow: 'var(--lotus-shadow)',
              display: 'flex',
              flexDirection: isDesktop ? (i % 2 === 0 ? 'row' : 'row-reverse') : 'column',
              alignItems: isDesktop ? 'stretch' : 'flex-start',
            }}
          >
            {/* Image */}
            <div style={{
              position: 'relative',
              flexShrink: 0,
              width: isDesktop ? 'min(38vh, 240px)' : '100%',
              aspectRatio: isDesktop ? '1 / 1' : '16 / 9',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: '-6px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, var(--gold-15) 0%, transparent 70%)',
                pointerEvents: 'none',
                display: isDesktop ? 'block' : 'none',
              }} />
              <img
                src={event.image}
                alt={event.alt}
                style={{ width: '100%', height: '100%', objectFit: isDesktop ? 'contain' : 'cover', objectPosition: isDesktop ? (i % 2 === 0 ? 'left center' : 'right center') : (event.mobilePosition || 'center'), display: 'block' }}
              />
              {/* paper edge shadow on image bottom (mobile) / side (desktop) */}
              {!isDesktop && (
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  height: '32px',
                  background: 'linear-gradient(to bottom, transparent, rgba(13,80,96,0.28))',
                  pointerEvents: 'none',
                }} />
              )}
            </div>

            {/* Details */}
            <div style={{
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              alignItems: isDesktop ? 'flex-start' : 'center',
              textAlign: isDesktop ? 'left' : 'center',
              gap: '10px',
              padding: isDesktop ? '28px 32px' : '20px 20px 24px',
            }}>
              <span style={{
                fontFamily: 'Cinzel, serif',
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '0.28em',
                color: 'var(--text-gold)',
                textTransform: 'uppercase',
                background: 'var(--lotus-pink-soft)',
                border: '1px solid rgba(217,139,164,0.34)',
                borderRadius: '20px',
                padding: '3px 12px',
              }}>
                {event.date}
              </span>

              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--type-title)',
                fontWeight: '700',
                color: 'var(--text-gold)',
                letterSpacing: '0.06em',
              }}>
                {event.name}
              </div>

<div style={{ display: 'flex', alignItems: 'center', justifyContent: isDesktop ? 'flex-start' : 'center', gap: '8px' }}>
                <ClockIcon />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(13px, 3.5vw, var(--type-caption))', color: 'var(--text-cream)', letterSpacing: '0.1em' }}>
                  {event.time}
                </span>
              </div>

<div style={{ display: 'flex', alignItems: 'center', justifyContent: isDesktop ? 'flex-start' : 'center', gap: '8px' }}>
                <PinIcon />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(13px, 3.5vw, var(--type-caption))', color: 'var(--text-cream)', letterSpacing: '0.08em' }}>
                  {event.venue}
                </span>
              </div>

              <EventCountdown date={event.date} time={event.time} />

              <div style={{ width: '32px', height: '1px', background: 'linear-gradient(to right, var(--lotus-pink), transparent)', margin: isDesktop ? '2px 0' : '2px auto' }} />

              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--type-body)', color: 'var(--text-cream)', lineHeight: '1.75', margin: 0, maxWidth: isDesktop ? '340px' : '100%', opacity: 0.88 }}>
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </PageLayout>
  )
}
