import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const { groom, bride, dateDay, dateMonthFull, dateYear, day, time, liveStreamUrl, liveStreamStart } = WEDDING_CONFIG

// Convert any YouTube URL to an embeddable src
function getEmbedUrl(url) {
  if (!url) return null
  try {
    const u = new URL(url)
    let videoId = null
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/watch')) videoId = u.searchParams.get('v')
      else if (u.pathname.startsWith('/live/')) videoId = u.pathname.split('/live/')[1]?.split('?')[0]
      else if (u.pathname.startsWith('/embed/')) return url // already embed
    } else if (u.hostname === 'youtu.be') {
      videoId = u.pathname.slice(1).split('?')[0]
    }
    if (videoId) return `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0`
    return url
  } catch {
    return url
  }
}

function getStreamTimeLeft() {
  // Strip timezone abbreviation (e.g. "IST") — JS can't parse it reliably
  const timeStr = liveStreamStart.replace(/\s+[A-Z]{2,5}$/, '')
  const target = new Date(`${dateMonthFull} ${dateDay}, ${dateYear} ${timeStr}`)
  const diff = isNaN(target) ? -1 : target - Date.now()
  if (diff <= 0) return null
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function StreamCountdown() {
  const [tl, setTl] = useState(getStreamTimeLeft)
  useEffect(() => {
    const id = setInterval(() => setTl(getStreamTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = tl
    ? (tl.days > 0
        ? [{ v: tl.days, l: 'Days' }, { v: tl.hours, l: 'Hrs' }, { v: tl.minutes, l: 'Min' }, { v: tl.seconds, l: 'Sec' }]
        : [{ v: tl.hours, l: 'Hrs' }, { v: tl.minutes, l: 'Min' }, { v: tl.seconds, l: 'Sec' }])
    : null

  return (
    <div style={{
      width: '100%',
      padding: '20px 18px',
      background: 'var(--lotus-paper)',
      border: '1px solid var(--lotus-border-soft)',
      borderRadius: '10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '14px',
    }}>
      <p style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--type-overline)',
        letterSpacing: '0.26em',
        color: 'var(--text-cream)',
        textTransform: 'uppercase',
        textAlign: 'center',
      }}>
        Stream goes live in
      </p>
      {units ? (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
          {units.map(({ v, l }, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                background: 'var(--lotus-chip-bg)', border: '1px solid var(--lotus-border-soft)',
                borderRadius: '6px', padding: '8px 12px', minWidth: '52px',
              }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(22px, 6vw, 30px)', fontWeight: '700', color: 'var(--text-gold)', lineHeight: 1 }}>
                  {String(v).padStart(2, '0')}
                </span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '8px', letterSpacing: '0.18em', color: 'var(--text-cream)', textTransform: 'uppercase', opacity: 0.7, marginTop: '4px' }}>
                  {l}
                </span>
              </div>
              {i < units.length - 1 && (
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', color: 'var(--text-cream)', marginBottom: '12px' }}>:</span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-subhead)', color: 'var(--text-gold)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          We&apos;re Live!
        </span>
      )}
      <p style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--type-overline)',
        letterSpacing: '0.14em',
        color: 'var(--text-gold)',
        opacity: 0.75,
      }}>
        {dateMonthFull} {dateDay}, {dateYear} · {liveStreamStart}
      </p>
    </div>
  )
}

export default function LiveStream({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const embedUrl = getEmbedUrl(liveStreamUrl)

  function copyLink() {
    if (liveStreamUrl) {
      navigator.clipboard.writeText(liveStreamUrl).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  return (
    <PageLayout index={index} title="Live Stream" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '16px 24px 60px',
        width: '100%',
      }}>
        <div style={{
          width: '100%',
          maxWidth: isDesktop ? '840px' : '96vw',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: isDesktop ? '32px' : '24px',
          borderRadius: '14px',
          background: 'var(--lotus-card-bg)',
          border: '1px solid var(--lotus-border)',
          boxShadow: 'var(--lotus-shadow)',
          padding: isDesktop ? '32px 36px' : '24px 20px',
        }}>

          {/* Icon */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              width: isDesktop ? '80px' : '64px',
              height: isDesktop ? '80px' : '64px',
              borderRadius: '50%',
              border: '1px solid rgba(13,80,96,0.35)',
              background: 'rgba(13,80,96,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={isDesktop ? 32 : 26} height={isDesktop ? 32 : 26} viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="10 8 16 12 10 16 10 8" fill="var(--text-gold)" stroke="none"/>
            </svg>
          </motion.div> */}

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px' }}
          >
            <p style={{
              fontFamily: 'Cinzel, serif',
              fontSize: 'var(--type-body)',
              color: 'var(--text-cream)',
              letterSpacing: '0.1em',
              lineHeight: '1.8',
            }}>
              {WEDDING_CONFIG.liveStreamSubtitle}
            </p>
            <p style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'var(--type-body)',
              fontStyle: 'italic',
              color: 'var(--text-cream)',
              letterSpacing: '0.06em',
              opacity: 0.75,
            }}>
              {WEDDING_CONFIG.liveStreamQuote}
            </p>
          </motion.div>

          {/* Separator */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}
          >
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, var(--lotus-pink))' }} />
            <div style={{ width: '10px', height: '10px', background: 'var(--lotus-pink)', transform: 'rotate(45deg)', flexShrink: 0, boxShadow: '0 0 8px rgba(217,139,164,0.35)' }} />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, var(--lotus-pink))' }} />
          </motion.div>

          {/* Event info cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            {[
              {
                label: 'Couple',
                value: `${bride} & ${groom}`,
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
              },
              {
                label: 'Date',
                value: `${day}, ${dateDay} ${dateMonthFull} ${dateYear}`,
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
              },
              {
                label: 'Time',
                value: time,
                icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
              },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: isDesktop ? '14px 18px' : '12px 14px',
                background: 'var(--lotus-paper)',
                border: '1px solid var(--lotus-border-soft)',
                borderRadius: '8px',
              }}>
                <div style={{
                  flexShrink: 0,
                  width: isDesktop ? '34px' : '28px',
                  height: isDesktop ? '34px' : '28px',
                  borderRadius: '50%',
                  background: 'var(--lotus-pink-soft)',
                  border: '1px solid rgba(217,139,164,0.34)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {item.icon}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <span style={{ fontFamily: 'Cinzel, serif', fontSize: 'var(--type-overline)', letterSpacing: '0.28em', color: 'var(--text-cream)', textTransform: 'uppercase' }}>
                    {item.label}
                  </span>
                  <span style={{ fontFamily: 'Cinzel, serif', fontSize: 'var(--type-caption)', color: 'var(--text-gold)', letterSpacing: '0.07em' }}>
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Embedded player — shown when URL is set */}
          {embedUrl && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.3 }}
              style={{
                width: '100%',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid var(--lotus-border-soft)',
                background: '#000',
                aspectRatio: '16 / 9',
              }}
            >
              <iframe
                src={embedUrl}
                title="Wedding Live Stream"
                width="100%"
                height="100%"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ display: 'block', border: 'none' }}
              />
            </motion.div>
          )}

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {/* Watch Live / Coming Soon */}
            {liveStreamUrl ? (
              <a
                href={liveStreamUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '14px 16px',
                  fontFamily: 'Cinzel, serif',
                  fontSize: 'var(--type-caption)',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  background: 'var(--lotus-pink-soft)',
                  border: '1px solid rgba(217,139,164,0.34)',
                  color: 'var(--text-gold)',
                  transition: 'background 0.2s, border-color 0.2s',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/>
                </svg>
                {WEDDING_CONFIG.liveStreamWatchLabel}
              </a>
            ) : (
              <StreamCountdown />
            )}

            {/* Copy link */}
            {liveStreamUrl && (
              <button
                onClick={copyLink}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: '100%',
                  padding: '12px 16px',
                  fontFamily: 'Cinzel, serif',
                  fontSize: 'var(--type-caption)',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  background: 'transparent',
                  border: '1px solid var(--lotus-border-soft)',
                  color: copied ? 'var(--text-gold)' : 'var(--text-cream)',
                  transition: 'color 0.2s, border-color 0.2s',
                }}
              >
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {WEDDING_CONFIG.liveStreamCopied}
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                    </svg>
                    {WEDDING_CONFIG.liveStreamCopyLabel}
                  </>
                )}
              </button>
            )}
          </motion.div>

          {/* Footer note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.55 }}
            style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >

            <p style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'var(--type-body)',
              fontStyle: 'italic',
              color: 'var(--text-cream)',
              letterSpacing: '0.04em',
              lineHeight: '1.8',
              maxWidth: '92vw',
              opacity: 0.75,
            }}>
              {WEDDING_CONFIG.liveStreamFooterNote}
            </p>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  )
}
