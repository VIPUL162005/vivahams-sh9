import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const EVENTS = WEDDING_CONFIG.venueEvents

const PinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
  </svg>
)

const CalendarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
  </svg>
)

const MapIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
    <line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
  </svg>
)

export default function Venue({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  function openMap(venueName, location) {
    const query = encodeURIComponent(`${venueName}, ${location}`)
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener')
  }

  return (
    <PageLayout index={index} title="Venue" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 24px 60px',
        width: '100%',
        gap: isDesktop ? '36px' : '28px',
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
          {WEDDING_CONFIG.venueSubtitle}
        </motion.p>

        {/* Event venue cards */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          display: 'flex',
          flexDirection: 'column',
          gap: isDesktop ? '20px' : '16px',
        }}>
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.1 * i }}
              style={{
                borderRadius: '10px',
                padding: isDesktop ? '20px 24px' : '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                position: 'relative',
                overflow: 'hidden',
                background: 'var(--lotus-card-bg)',
                border: '1px solid var(--lotus-border)',
                boxShadow: 'var(--lotus-shadow)',
              }}
            >
              {/* Corner accent top-left */}
              <div style={{ position: 'absolute', top: 8, left: 8, width: 10, height: 10, borderTop: '1px solid var(--lotus-pink)', borderLeft: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
              <div style={{ position: 'absolute', bottom: 8, right: 8, width: 10, height: 10, borderBottom: '1px solid var(--lotus-pink)', borderRight: '1px solid var(--lotus-pink)', opacity: 0.65 }} />

              {/* Event name */}
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--type-subhead)',
                fontWeight: '700',
                color: 'var(--text-gold)',
                letterSpacing: '0.1em',
              }}>
                {event.name}
              </div>

              {/* Date & time row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CalendarIcon />
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-caption)', color: 'var(--text-cream)', letterSpacing: '0.1em' }}>
                    {event.date}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ClockIcon />
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-caption)', color: 'var(--text-cream)', letterSpacing: '0.1em' }}>
                    {event.time}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: '1px', background: 'linear-gradient(to right, var(--lotus-pink), transparent)', opacity: 0.7 }} />

              {/* Venue & map button */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
                  <PinIcon />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-body)', color: 'var(--text-cream)', letterSpacing: '0.08em' }}>
                      {event.venue}
                    </span>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-caption)', color: 'var(--text-cream)', letterSpacing: '0.12em' }}>
                      {event.location}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => openMap(event.venue, event.location)}
                  style={{
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'var(--lotus-pink-soft)',
                    border: '1px solid rgba(217,139,164,0.34)',
                    borderRadius: '20px',
                    padding: '8px 14px',
                    minHeight: '44px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'var(--type-caption)',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--text-gold)',
                    cursor: 'pointer',
                  }}
                >
                  <MapIcon /> Map
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dress code */}
        {/* <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            textAlign: 'center',
          }}
        >
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.5), transparent)' }} />
          <span style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '9px',
            letterSpacing: '0.28em',
            color: 'var(--text-cream)',
            textTransform: 'uppercase',
          }}>
            Dress Code
          </span>
          <span style={{
            fontFamily: 'Cinzel, serif',
            fontSize: isDesktop ? '13px' : '11px',
            color: 'var(--text-gold)',
            letterSpacing: '0.12em',
          }}>
            {WEDDING_CONFIG.dressCode}
          </span>
        </motion.div> */}

      </div>
    </PageLayout>
  )
}
