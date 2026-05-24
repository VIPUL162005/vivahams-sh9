import { motion, AnimatePresence } from 'framer-motion'

const ITEMS = [
  'Our Story',
  'Events Timeline',
  'Gallery',
  'RSVP',
  'Venue',
  'Countdown',
  'Contact',
  'Share Invitation',
]

const RADIUS = 38 // vmin

export default function RadialMenu({ open, onClose, onNavigate, currentIndex }) {
  return (
    <AnimatePresence>
      {open && (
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
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(ellipse at center, rgba(6,20,10,0.92) 0%, rgba(2,8,4,0.97) 100%)',
            backdropFilter: 'blur(6px)',
          }}
        >
          {/* Decorative rings */}
          {[52, 44, 36].map((r, i) => (
            <motion.div
              key={r}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.12 - i * 0.03 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.34, 1.56, 0.64, 1] }}
              style={{
                position: 'absolute',
                width: `${r * 2}vmin`,
                height: `${r * 2}vmin`,
                borderRadius: '50%',
                border: '1px solid var(--gold-50)',
                pointerEvents: 'none',
              }}
            />
          ))}

          {/* Center close button */}
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={onClose}
            style={{
              position: 'absolute',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
            background: 'var(--gold-10)',
            border: '1.5px solid var(--glow-60)',
            boxShadow: '0 0 16px var(--glow-30)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1L11 11M11 1L1 11" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.button>

          {/* Radial items */}
          {ITEMS.map((label, i) => {
            const angle = (i * 2 * Math.PI) / ITEMS.length - Math.PI / 2
            const x = Math.cos(angle) * RADIUS
            const y = Math.sin(angle) * RADIUS
            const active = i === currentIndex

            return (
              <motion.button
                key={label}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: 1,
                  x: `${x}vmin`,
                  y: `${y}vmin`,
                  scale: 1,
                }}
                exit={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                transition={{
                  duration: 0.45,
                  delay: 0.04 * i,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                onClick={(e) => {
                  e.stopPropagation()
                  onNavigate(i)
                  onClose()
                }}
                style={{
                  position: 'absolute',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '3px',
                  padding: '6px',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '8px',
                  color: active ? 'var(--text-gold)' : 'var(--text-gold)',
                  letterSpacing: '0.2em',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: active ? '11px' : '9px',
                  color: active ? 'var(--text-gold)' : 'var(--text-cream)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  textShadow: active ? '0 0 12px var(--glow-60)' : 'none',
                  transition: 'all 0.2s',
                }}>
                  {label}
                </span>
                {active && (
                  <div style={{
                    width: '20px',
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, var(--text-gold), transparent)',
                  }} />
                )}
              </motion.button>
            )
          })}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
