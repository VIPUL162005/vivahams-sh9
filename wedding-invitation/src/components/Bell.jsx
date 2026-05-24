import { motion } from 'framer-motion'

function playTemplebell() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  const ctx = new AudioCtx()

  // Ghanta (Hindu temple bell) — inharmonic partials with slow decay
  const partials = [
    { freq: 320,  gain: 0.70, decay: 3.8 },
    { freq: 804,  gain: 0.45, decay: 3.2 },
    { freq: 1147, gain: 0.28, decay: 2.6 },
    { freq: 1556, gain: 0.18, decay: 2.0 },
    { freq: 2080, gain: 0.12, decay: 1.5 },
    { freq: 640,  gain: 0.35, decay: 3.0 },
    { freq: 960,  gain: 0.22, decay: 2.4 },
  ]

  const masterGain = ctx.createGain()
  masterGain.gain.setValueAtTime(0.55, ctx.currentTime)
  masterGain.connect(ctx.destination)

  partials.forEach(({ freq, gain, decay }) => {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.connect(g)
    g.connect(masterGain)
    osc.type = 'sine'
    osc.frequency.value = freq
    const now = ctx.currentTime
    g.gain.setValueAtTime(gain, now)
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay)
    osc.start(now)
    osc.stop(now + decay)
  })
}

export default function Bell({ onClick, menuOpen }) {
  if (menuOpen) return null

  function handleClick() {
    playTemplebell()
    onClick()
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <div style={{
      position: 'fixed',
      top: isMobile ? '2px' : '14px',
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 300,
      pointerEvents: 'none',
    }}>
      <motion.button
        onClick={handleClick}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        style={{
          pointerEvents: 'auto',
          position: 'relative',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          width: '110px',
          height: '110px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Decorative ring — smaller radius */}
        <div style={{
          position: 'absolute',
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          border: '1.5px solid var(--glow-55)',
          background: menuOpen ? 'var(--gold-15)' : 'var(--bg-overlay)',
          backdropFilter: 'blur(6px)',
          boxShadow: menuOpen
            ? '0 0 20px var(--glow-45)'
            : '0 0 10px var(--glow-20)',
          transition: 'background 0.3s, box-shadow 0.3s',
        }} />

        {/* Bud image — larger, overflows ring */}
        <img
          src="/assets/bud.webp"
          alt="Menu"
          style={{
            position: 'relative',
            width: '60px',
            height: '60px',
            objectFit: 'contain',
            zIndex: 1,
          }}
        />
      </motion.button>
    </div>
  )
}
