import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const TARGET = new Date(WEDDING_CONFIG.dateISO)

function getTimeLeft() {
  const diff = TARGET - Date.now()
  if (diff <= 0) return null
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function Unit({ value, label, isDesktop, delay }) {
  const display = String(value).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1], delay }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: isDesktop ? '10px' : '7px',
      }}
    >
      {/* Number box */}
      <div style={{
        position: 'relative',
      width: isDesktop ? '88px' : 'clamp(58px, 16vw, 76px)',
        height: isDesktop ? '88px' : 'clamp(58px, 16vw, 76px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--lotus-chip-bg)',
        border: '1px solid var(--lotus-border-soft)',
        borderRadius: '8px',
      }}>
        {/* Corner accents */}
        <div style={{ position: 'absolute', top: 4, left: 4, width: 8, height: 8, borderTop: '1px solid var(--lotus-pink)', borderLeft: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
        <div style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderTop: '1px solid var(--lotus-pink)', borderRight: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
        <div style={{ position: 'absolute', bottom: 4, left: 4, width: 8, height: 8, borderBottom: '1px solid var(--lotus-pink)', borderLeft: '1px solid var(--lotus-pink)', opacity: 0.65 }} />
        <div style={{ position: 'absolute', bottom: 4, right: 4, width: 8, height: 8, borderBottom: '1px solid var(--lotus-pink)', borderRight: '1px solid var(--lotus-pink)', opacity: 0.65 }} />

        <span style={{
          fontFamily: 'var(--font-heading)',
          fontSize: isDesktop ? '38px' : 'clamp(26px, 7vw, 38px)',
          fontWeight: '700',
          color: 'var(--text-gold)',
          letterSpacing: '0.04em',
          lineHeight: 1,
        }}>
          {display}
        </span>
      </div>

      <span style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(9px, 2.2vw, 11px)',
        letterSpacing: '0.28em',
        color: 'var(--text-cream)',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>
    </motion.div>
  )
}

export default function Countdown({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <PageLayout index={index} title="Countdown" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '16px 24px 60px',
        width: '100%',
        gap: isDesktop ? '40px' : '28px',
      }}>
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: isDesktop ? '40px' : '28px',
          borderRadius: '14px',
          background: 'var(--lotus-card-bg)',
          border: '1px solid var(--lotus-border)',
          boxShadow: 'var(--lotus-shadow)',
          padding: isDesktop ? '40px 48px' : '28px 20px',
        }}>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(10px, 2.8vw, 12px)',
            letterSpacing: '0.2em',
            color: 'var(--text-cream)',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          {WEDDING_CONFIG.countdownSubtitle}
        </motion.p>

        {/* Date badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(9px, 2.5vw, 11px)',
            letterSpacing: '0.2em',
            color: 'var(--text-gold)',
            textTransform: 'uppercase',
            background: 'var(--lotus-pink-soft)',
            border: '1px solid rgba(217,139,164,0.34)',
            borderRadius: '20px',
            padding: isDesktop ? '5px 18px' : '4px 14px',
          }}
        >
          {WEDDING_CONFIG.day}, {WEDDING_CONFIG.dateDay} {WEDDING_CONFIG.dateMonth} {WEDDING_CONFIG.dateYear}
        </motion.div>

        {timeLeft ? (
          <>
            {/* Countdown grid */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: isDesktop ? '20px' : '8px',
              width: '100%',
            }}>
              <Unit value={timeLeft.days}    label="Days"    isDesktop={isDesktop} delay={0.35} />

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(14px, 4vw, 32px)',
                  color: 'var(--text-cream)',
                  lineHeight: 'clamp(58px, 16vw, 88px)',
                  userSelect: 'none',
                }}
              >
                :
              </motion.span>

              <Unit value={timeLeft.hours}   label="Hours"   isDesktop={isDesktop} delay={0.45} />

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(14px, 4vw, 32px)',
                  color: 'var(--text-cream)',
                  lineHeight: 'clamp(58px, 16vw, 88px)',
                  userSelect: 'none',
                }}
              >
                :
              </motion.span>

              <Unit value={timeLeft.minutes} label="Minutes" isDesktop={isDesktop} delay={0.55} />

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(14px, 4vw, 32px)',
                  color: 'var(--text-cream)',
                  lineHeight: 'clamp(58px, 16vw, 88px)',
                  userSelect: 'none',
                }}
              >
                :
              </motion.span>

              <Unit value={timeLeft.seconds} label="Seconds" isDesktop={isDesktop} delay={0.65} />
            </div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              style={{
                width: isDesktop ? '200px' : '140px',
                height: '1px',
                background: 'linear-gradient(to right, transparent, var(--lotus-pink), transparent)',
              }}
            />

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--type-body)',
                fontStyle: 'italic',
                color: 'var(--text-cream)',
                textAlign: 'center',
                maxWidth: isDesktop ? '600px' : '88vw',
                lineHeight: '1.9',
              }}
            >
              {WEDDING_CONFIG.countdownQuote}
            </motion.p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'var(--type-display)',
              fontWeight: '700',
              color: 'var(--text-gold)',
              letterSpacing: '0.1em',
              textAlign: 'center',
            }}>
              {WEDDING_CONFIG.countdownArrived}
            </span>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--type-body)',
              fontStyle: 'italic',
              color: 'var(--text-cream)',
              textAlign: 'center',
              maxWidth: '88vw',
              lineHeight: '1.9',
            }}>
              Today {WEDDING_CONFIG.groom} & {WEDDING_CONFIG.bride} begin their forever.
            </p>
          </motion.div>
        )}
        </div>
      </div>
    </PageLayout>
  )
}
