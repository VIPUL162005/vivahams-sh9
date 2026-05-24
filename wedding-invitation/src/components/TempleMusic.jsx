import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

// Place your audio file at: public/assets/song.mpeg
const MUSIC_URL = '/assets/song.mpeg'

export default function TempleMusic() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio(MUSIC_URL)
    audio.loop = true
    audio.volume = 0.35
    audio.onplay = () => setPlaying(true)
    audio.onpause = () => setPlaying(false)
    audioRef.current = audio

    // Auto-play (browsers allow this after the user clicked the cover)
    audio.play().catch(() => {})

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.paused ? audio.play().catch(() => {}) : audio.pause()
  }, [])

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      onClick={toggle}
      title={playing ? 'Mute music' : 'Unmute music'}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '20px',
        zIndex: 300,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: 'var(--lotus-paper-strong)',
        border: '1.5px solid var(--lotus-border)',
        boxShadow: '0 8px 18px rgba(13,80,96,0.16)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(6px)',
      }}
    >
      {playing ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#0D5060" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 010 7.07" />
          <path d="M19.07 4.93a10 10 0 010 14.14" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#0D5060" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </motion.button>
  )
}
