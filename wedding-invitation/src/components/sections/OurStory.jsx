import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

export default function OurStory({ index, onNext, onPrev }) {
  const { groom, bride, ourStory } = WEDDING_CONFIG
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <PageLayout index={index} title="Our Story" onNext={onNext} onPrev={onPrev} headerPaddingTop="clamp(120px, 28vw, 180px)">
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '16px 24px 60px',
        width: '100%',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
          style={{
            position: 'relative',
            width: isDesktop ? 'min(50vh, 420px)' : 'min(85vw, 360px)',
            aspectRatio: '1 / 1',
            margin: '8px auto 0',
          }}
        >
          {/* Outer glow ring */}
          <div style={{
            position: 'absolute',
            inset: '-6px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--gold-18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Couple photo clipped to circle */}
          <img
            src={ourStory.coupleImage}
            alt={`${groom} & ${bride}`}
            onError={e => { e.currentTarget.style.display = 'none' }}
            style={{
              position: 'absolute',
              top: '15%',
              left: '15%',
              width: '70%',
              height: '70%',
              objectFit: 'cover',
              objectPosition: 'center top',
              borderRadius: '50%',
            }}
          />

          {/* Ring frame overlay */}
          <img
            src="/assets/ring.webp"
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
          fontFamily: 'var(--font-heading)',
            fontSize: 'var(--type-body)',
            color: '#0D5060',
            letterSpacing: '0.08em',
            textAlign: 'center',
            fontStyle: 'italic',
            marginTop: '20px',
            maxWidth: 'min(88vw, 400px)',
            lineHeight: '1.8',
            whiteSpace: 'pre-line',
          }}
        >
          {ourStory.quote1}
        </motion.p>

        {/* Separator */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginTop: '28px',
            width: isDesktop ? '320px' : '70vw',
          }}
        >
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.35))' }} />
          <div style={{ width: '7px', height: '7px', background: '#0D5060', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(13,80,96,0.35))' }} />
        </motion.div>

        {/* Timeline */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          margin: isDesktop ? '30vh auto 0' : '30svh auto 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '0',
          position: 'relative',
          paddingLeft: isDesktop ? '0' : '28px',
        }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--type-body)',
              color: '#0D5060',
              letterSpacing: '0.06em',
              textAlign: 'center',
              fontStyle: 'italic',
              marginBottom: '40px',
              maxWidth: 'var(--content-w)',
              alignSelf: 'center',
              lineHeight: '2.1',
              whiteSpace: 'pre-line',
            }}
          >
            {ourStory.quote2}
          </motion.p>

          {/* Line: center on desktop, left on mobile */}
          <div style={{
            position: 'absolute',
            left: isDesktop ? '50%' : '8px',
            top: '8px',
            bottom: '8px',
            width: '1px',
            transform: isDesktop ? 'translateX(-50%)' : 'none',
            background: 'linear-gradient(to bottom, transparent, rgba(13,80,96,0.35) 10%, rgba(13,80,96,0.35) 90%, transparent)',
          }} />

          {ourStory.timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1 * i, ease: [0.4, 0, 0.2, 1] }}
              style={{
                display: 'flex',
                justifyContent: isDesktop ? (item.align === 'left' ? 'flex-start' : 'flex-end') : 'flex-start',
                paddingBottom: isDesktop ? '40px' : '56px',
                position: 'relative',
              }}
            >
              {/* Tick line */}
              <div style={{
                position: 'absolute',
                left: isDesktop
                  ? (item.align === 'left' ? 'calc(50% - 16px)' : '50%')
                  : '-28px',
                top: '15px',
                width: '16px',
                height: '1px',
                background: '#0D5060',
                zIndex: 1,
              }} />

              {/* Content card */}
              <div style={{
                width: isDesktop ? '44%' : '100%',
                background: 'var(--lotus-card-bg)',
                border: '1px solid var(--lotus-border)',
                borderRadius: '10px',
                padding: '16px 18px',
                boxShadow: 'var(--lotus-shadow)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Paper texture overlay */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '10px',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.07'/%3E%3C/svg%3E")`,
                  backgroundSize: '200px 200px',
                  pointerEvents: 'none',
                  mixBlendMode: 'multiply',
                  opacity: 0.6,
                }} />
                {/* Aged edge vignette */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '10px',
                  boxShadow: 'inset 0 0 18px rgba(13,80,96,0.08)',
                  pointerEvents: 'none',
                }} />
                <span style={{ fontFamily: 'var(--font-heading)',fontWeight:800, fontSize: 'var(--type-caption)', letterSpacing: '0.22em', color: '#0D5060', textTransform: 'uppercase', position: 'relative', zIndex: 1 }}>
                  {item.date}
                </span>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--type-subhead)', fontWeight: '700', color: '#0D5060', marginTop: '6px', letterSpacing: '0.08em', position: 'relative', zIndex: 1 }}>
                  {item.heading}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)',fontWeight:600, fontSize: 'var(--type-caption)', color: '#0D5060', letterSpacing: '0.1em', marginTop: '4px', fontStyle: 'italic', position: 'relative', zIndex: 1 }}>
                  {item.sub}
                </div>
                <div style={{ fontSize: 'var(--type-body)', color: '#0D5060', lineHeight: '1.8', marginTop: '10px', fontFamily: 'var(--font-serif)', position: 'relative', zIndex: 1 }}>
                  {item.body}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
