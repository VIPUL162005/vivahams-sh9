import { useRef, useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { WEDDING_CONFIG } from '../config'

const springEntry = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

function entryTransition(d) {
  return { duration: 0.55, ease: [0.34, 1.56, 0.64, 1], delay: d }
}

export default function Cover({ onEnter }) {
  const wrapperRef = useRef(null)
  const touchStartYRef = useRef(null)
  const audioRef = useRef(null)
  const dismissedRef = useRef(false)
  const wrapperControls = useAnimation()
  const leftDoorControls = useAnimation()
  const rightDoorControls = useAnimation()
  const useTempleDoors = WEDDING_CONFIG.coverAnimation !== 'slide-up'
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [isUltrawide, setIsUltrawide] = useState(() => window.innerWidth >= 768 && (window.innerWidth / window.innerHeight) > 2.0)
  const [bgImage, setBgImage] = useState('')
  const [bgSize, setBgSize] = useState('cover')
  const [bgPos, setBgPos] = useState('center center')

  // Om sound
  useEffect(() => {
    if (WEDDING_CONFIG.coverSound) {
      const audio = new Audio(WEDDING_CONFIG.coverSound)
      audio.volume = 0.55
      audioRef.current = audio
      audio.play().catch(() => { /* autoplay blocked — will play on first tap */ })
    }
    return () => {
      if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = '' }
    }
  }, [])

  // Background image switching
  useEffect(() => {
    function updateBg() {
      const desktop = window.innerWidth >= 768
      const ratio = window.innerWidth / window.innerHeight
      const ultrawide = desktop && ratio > 2.0
      setIsDesktop(desktop)
      setIsUltrawide(ultrawide)
      if (ultrawide) {
        setBgImage("url('/assets/cover-landscape21.webp')")
        setBgSize('cover')
        setBgPos('center center')
      } else if (desktop) {
        setBgImage("url('/assets/cover-landscape16.webp')")
        setBgSize('cover')
        setBgPos('center center')
      } else {
        setBgImage("url('/assets/cover-portrait.webp')")
        setBgSize('cover')
        setBgPos('center top')
      }
    }

    updateBg()
    window.addEventListener('resize', updateBg)
    return () => window.removeEventListener('resize', updateBg)
  }, [])

  // Touch swipe detection
  useEffect(() => {
    function onTouchStart(e) {
      touchStartYRef.current = e.touches[0].clientY
    }
    function onTouchEnd(e) {
      if (touchStartYRef.current === null) return
      const delta = touchStartYRef.current - e.changedTouches[0].clientY
      if (delta > 50) triggerDismiss()
      touchStartYRef.current = null
    }

    const el = wrapperRef.current
    if (!el) return
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  function triggerDismiss() {
    if (dismissedRef.current) return
    dismissedRef.current = true
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {})
    }
    if (useTempleDoors) {
      const ease = [0.7, 0, 0.3, 1]
      Promise.all([
        leftDoorControls.start({ x: '-100%', transition: { duration: 1.0, ease } }),
        rightDoorControls.start({ x: '100%',  transition: { duration: 1.0, ease } }),
      ]).then(onEnter)
    } else {
      wrapperControls.start({
        y: '-100vh',
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
      }).then(onEnter)
    }
  }

  const nameStyle = {
    display: 'block',
    width: '100%',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 'clamp(28px, 9.5vw, 50px)',
    color: '#0D5060',
    letterSpacing: '0.04em',
    lineHeight: 1.1,
    textShadow: '0 1px 3px rgba(255,240,230,0.6), 0 0 20px rgba(201,168,124,0.35)',
    textAlign: 'center',
  }

  const doorBg = {
    position: 'absolute',
    top: 0,
    width: '100vw',
    height: '100%',
    backgroundImage: bgImage,
    backgroundSize: bgSize,
    backgroundRepeat: 'no-repeat',
  }

  const wrapperStyle = useTempleDoors
    ? { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', cursor: 'pointer', zIndex: 100, overflow: 'hidden' }
    : { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', cursor: 'pointer', zIndex: 100, overflow: 'hidden',
        backgroundImage: bgImage, backgroundSize: bgSize, backgroundRepeat: 'no-repeat', backgroundPosition: bgPos }

  return (
    <motion.div
      ref={wrapperRef}
      animate={wrapperControls}
      onClick={triggerDismiss}
      style={wrapperStyle}
    >
      {/* Temple-door panels (only for temple-doors mode) */}
      {useTempleDoors && (
        <>
          {/* Left door */}
          <motion.div
            animate={leftDoorControls}
            style={{ position: 'absolute', left: 0, top: 0, width: '50%', height: '100%', overflow: 'hidden', zIndex: 1 }}
          >
            <div style={{ ...doorBg, left: 0, backgroundPosition: bgPos }} />
          </motion.div>

          {/* Right door */}
          <motion.div
            animate={rightDoorControls}
            style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', overflow: 'hidden', zIndex: 1 }}
          >
            <div style={{ ...doorBg, right: 0, backgroundPosition: bgPos }} />
          </motion.div>

          {/* Door seam — gold line where doors meet */}
          <div style={{
            position: 'absolute', left: '50%', top: 0,
            width: '1px', height: '100%',
            background: 'linear-gradient(to bottom, transparent, var(--gold-40) 20%, var(--gold-60) 50%, var(--gold-40) 80%, transparent)',
            transform: 'translateX(-0.5px)',
            zIndex: 2, pointerEvents: 'none',
          }} />
        </>
      )}

      {/* Text overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100vw', height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: isUltrawide ? '33vh' : isDesktop ? '33vh' : '28vh',
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        {/* Text block */}
        <div
          style={{
            width: isDesktop ? 'min(28vw, 400px)' : 'min(78vw, 340px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {/* 0 — Ganesh */}
          {/* <motion.img
            src="/assets/ganesh.webp"
            alt=""
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.05)}
            style={{
              display: 'block',
              width: isDesktop ? 'clamp(64px, 6vw, 90px)' : 'clamp(56px, 15vw, 80px)',
              height: 'auto',
              marginBottom: '12px',
            }}
          /> */}

          {/* 1 — Together with their families */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.20)}
            spellCheck={false}
            style={{
              display: 'block',
              width: '100%',
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(11px, 3.5vw, 13px)',
              color: '#0D5060',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: '10px',
            }}
          >
            {WEDDING_CONFIG.coverTagline}
          </motion.span>

          {/* 2 — Bride */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.36)}
            style={nameStyle}
          >
            {WEDDING_CONFIG.bride}
          </motion.span>

          {/* 3 — "and" */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.50)}
            style={{
              display: 'block',
              width: '100%',
              fontFamily: 'var(--font-body)',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(20px, 5.5vw, 30px)',
              color: '#0D5060',
              letterSpacing: '0.06em',
              textAlign: 'center',
            }}
          >
            and
          </motion.span>

          {/* 4 — Groom */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.64)}
            style={nameStyle}
          >
            {WEDDING_CONFIG.groom}
          </motion.span>

          {/* 5 — Invite you to celebrate */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.78)}
            spellCheck={false}
            style={{
              display: 'block',
              width: '100%',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(11px, 3.5vw, 13px)',
              color: '#0D5060',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginTop: '11px',
              marginBottom: '14px',
              wordSpacing: '0.15em',
            }}
          >
            {WEDDING_CONFIG.coverSubtitle}
          </motion.span>

          {/* 6 — Gold divider */}
          <motion.div
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(0.92)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%',
              marginBottom: '108px',
            }}
          >
            <div style={{
              flex: 1,
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.35), transparent)',
            }} />
            <div style={{
              width: '5px',
              height: '5px',
              background: '#0D5060',
              transform: 'rotate(45deg)',
              flexShrink: 0,
            }} />
            <div style={{
              flex: 1,
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.35), transparent)',
            }} />
          </motion.div>

          {/* 7 — Date */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(1.06)}
            style={{
              display: 'block',
              width: '100%',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(13px, 4.2vw, 18px)',
              color: '#0D5060',
              letterSpacing: '0.14em',
              textAlign: 'center',
              marginBottom: '5px',
            }}
          >
            {WEDDING_CONFIG.dateMonth}
            <span style={{ color: '#c9a87c', margin: '0 7px' }}>|</span>
            {WEDDING_CONFIG.dateDay}
            <span style={{ color: '#c9a87c', margin: '0 7px' }}>|</span>
            {WEDDING_CONFIG.dateYear}
          </motion.span>

          {/* 8 — Day of week */}
          <motion.span
            initial={springEntry.initial}
            animate={springEntry.animate}
            transition={entryTransition(1.20)}
            style={{
              display: 'block',
              width: '100%',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(8px, 2vw, 9px)',
              color: '#0D5060',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            {WEDDING_CONFIG.day}
          </motion.span>
        </div>

        {/* Swipe CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
          style={{
            width: '60vw',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '7px',
            marginTop: '16px',
          }}
        >
          <span style={{
            display: 'block',
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(8px, 2.2vw, 10px)',
            color: '#0D5060',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            textAlign: 'center',
            fontWeight: 700,
          }}>
            {WEDDING_CONFIG.coverSwipeCta}
          </span>
          <div
            className="chevron-bounce"
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              border: '1.5px solid rgba(13,80,96,0.35)',
              background: 'rgba(255,240,230,0.35)',
              boxShadow: '0 0 10px rgba(201,168,124,0.25), inset 0 0 6px rgba(255,240,230,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="16"
              height="10"
              viewBox="0 0 22 13"
              fill="none"
            >
              <path
                d="M1 12 L11 1 L21 12"
                stroke="#0D5060"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
