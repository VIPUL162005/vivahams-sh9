import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const ITEMS = [
  {
    label: 'Home',
    index: -1,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>,
  },
  {
    label: 'Our Story',
    index: 0,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  },
  {
    label: 'Events Timeline',
    index: 1,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>,
  },
  {
    label: 'Gallery',
    index: 2,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>,
  },
  {
    label: 'RSVP',
    index: 3,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.99 1.18 2 2 0 013 .01h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0121.99 15l-.07 1.92z"/></svg>,
  },
  {
    label: 'Venue',
    index: 4,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  },
  {
    label: 'Countdown',
    index: 5,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  },
  {
    label: 'Contact',
    index: 6,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>,
  },
  {
    label: 'Share Invitation',
    index: 7,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49"/></svg>,
  },
  {
    label: 'Live Stream',
    index: 8,
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/></svg>,
  },
]

export default function Menu({ open, onClose, onNavigate, currentIndex }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  function handleSelect(index) {
    onNavigate(index)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop — always shown, covers all content behind the menu */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(13,80,96,0.24)',
              backdropFilter: 'blur(4px)',
            }}
          />

          <motion.div
            initial={isDesktop ? { x: '-100%' } : { opacity: 0 }}
            animate={isDesktop ? { x: 0 } : { opacity: 1 }}
            exit={isDesktop ? { x: '-100%' } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: isDesktop ? '40vh' : '100%',
              height: '100vh',
              zIndex: 201,
              backgroundImage: "url('/assets/menu.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
            }}
          >
          {/* Semi-transparent overlay — keeps marble visible but text legible */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(238,249,251,0.86)',
            pointerEvents: 'none',
            zIndex: 0,
          }} />
          {/* Close button — top right */}
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '36px',
              height: '36px',
              minWidth: '36px',
              minHeight: '36px',
              borderRadius: '50%',
              background: 'var(--lotus-chip-bg)',
              border: '1.5px solid var(--lotus-border)',
              boxShadow: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              zIndex: 2,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1L11 11M11 1L1 11" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.button>

          {/* Top-left corner decoration (flipped) */}
          <img
            src="/assets/menu.webp"
            onError={e => { e.currentTarget.style.display = 'none' }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '55%',
              pointerEvents: 'none',
              zIndex: 0,
              opacity: 0.55,
              transform: 'scale(-1, -1)',
            }}
          />

          {/* Bottom-right corner decoration */}
          <img
            src="/assets/menu.webp"
            onError={e => { e.currentTarget.style.display = 'none' }}
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '55%',
              pointerEvents: 'none',
              zIndex: 0,
              opacity: 0.55,
            }}
          />

          {/* Menu items */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '2px',
            width: '100%',
            paddingLeft: isDesktop ? '71px' : '63px',
            paddingRight: '24px',
            overflowY: 'auto',
            maxHeight: '80vh',
            position: 'relative',
            zIndex: 1,
          }}>
            {ITEMS.map((item, i) => {
              const active = item.index === currentIndex
              return (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                  onClick={() => handleSelect(item.index)}
                  style={{
                    background: active ? 'var(--lotus-pink-soft)' : 'rgba(238,249,251,0.18)',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: '14px',
                    padding: '10px 12px',
                    width: '100%',
                    color: '#0D5060',
                  }}
                >
                  <span style={{ flexShrink: 0, opacity: 1, filter: 'drop-shadow(0 1px 2px rgba(13,80,96,0.18))' }}>
                    {item.icon}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#0D5060',
                    textShadow: '0 1px 4px rgba(245,237,224,0.9), 0 0px 1px rgba(13,80,96,0.3)',
                    fontWeight: 700,
                  }}>
                    {item.label}
                  </span>
                  {active && (
                    <div style={{
                      marginLeft: 'auto',
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      background: 'var(--lotus-pink)',
                      flexShrink: 0,
                    }} />
                  )}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
