import { useState, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { WEDDING_CONFIG } from './config'
import Cover from './components/Cover'
import MainBackground from './components/MainBackground'
import CornerOverlay from './components/CornerOverlay'
import Bell from './components/Bell'
import Menu from './components/Menu'
import TempleMusic from './components/TempleMusic'
import OurStory from './components/sections/OurStory'
import EventsTimeline from './components/sections/EventsTimeline'
import Gallery from './components/sections/Gallery'
import Rsvp from './components/sections/Rsvp'
import Venue from './components/sections/Venue'
import Countdown from './components/sections/Countdown'
import Contact from './components/sections/Contact'
import ShareInvitation from './components/sections/ShareInvitation'
import LiveStream from './components/sections/LiveStream'
import './index.css'

const SECTIONS = [
  OurStory,
  EventsTimeline,
  Gallery,
  Rsvp,
  Venue,
  Countdown,
  Contact,
  ShareInvitation,
  LiveStream,
]

function applyTheme(t) {
  if (!t) return
  const r = document.documentElement
  r.style.setProperty('--gold',  t.primaryText)
  r.style.setProperty('--cream', t.cream)
  r.style.setProperty('--bg',    t.background)
  document.body.style.background = t.cream
  const p = t.primaryRgb
  const g = t.glowRgb
  const c = t.creamRgb
  const b = t.backgroundRgb
  ;[4,5,6,8,10,12,15,18,20,22,25,30,35,40,45,50,55,60,65,70,75,80].forEach(n => {
    r.style.setProperty(`--gold-${String(n).padStart(2,'0')}`, `rgba(${p},${n/100})`)
  })
  ;[10,20,25,30,35,45,50,55,60,75].forEach(n => {
    r.style.setProperty(`--glow-${String(n).padStart(2,'0')}`, `rgba(${g},${n/100})`)
  })
  r.style.setProperty('--cream-50',   `rgba(${c},0.50)`)
  r.style.setProperty('--cream-65',   `rgba(${c},0.65)`)
  r.style.setProperty('--bg-overlay', `rgba(${b},0.50)`)
  r.style.setProperty('--bg-deep',    `rgba(${b},0.96)`)
  r.style.setProperty('--text-gold', t.primaryText)
  r.style.setProperty('--text-gold-dim', `rgba(${p},0.65)`)
  r.style.setProperty('--text-cream', `rgba(${p},0.76)`)
  r.style.setProperty('--text-cream-dim', `rgba(${p},0.55)`)
  r.style.setProperty('--lotus-border', `rgba(${p},0.28)`)
  r.style.setProperty('--lotus-border-soft', `rgba(${p},0.16)`)
  r.style.setProperty('--lotus-shadow', `0 14px 34px rgba(${p},0.16), inset 0 1px 0 rgba(255,255,255,0.65)`)
  const f = (t.fontPresets && t.fontPreset && t.fontPresets[t.fontPreset]) || t.fonts
  if (f) {
    r.style.setProperty('--font-display', f.display)
    r.style.setProperty('--font-heading', f.heading)
    r.style.setProperty('--font-body',    f.body)
    r.style.setProperty('--font-serif',   f.serif)
    if (f.googleFontsUrl) {
      const link = document.getElementById('google-fonts')
      if (link) link.href = f.googleFontsUrl
    }
  }
}

export default function App() {
  const [coverDismissed, setCoverDismissed] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [bgHidden, setBgHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const sectionRefs = useRef([])

  useEffect(() => {
    applyTheme(WEDDING_CONFIG.theme)
  }, [])

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    if (!coverDismissed) return
    const observers = sectionRefs.current.map((el, i) => {
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setCurrentIndex(i) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(obs => obs?.disconnect())
  }, [coverDismissed])

  // Fade background as soon as the top of OurStory (index 0) scrolls
  // past the top of the viewport — i.e. the moment it starts leaving.
  useEffect(() => {
    if (!coverDismissed) return
    const el = sectionRefs.current[0]
    if (!el) return
    function check() {
      setBgHidden(el.getBoundingClientRect().top < 0)
    }
    window.addEventListener('scroll', check, { passive: true })
    check()
    return () => window.removeEventListener('scroll', check)
  }, [coverDismissed])

  function goTo(index) {
    if (index === -1) {
      setCoverDismissed(false)
      window.scrollTo({ top: 0 })
      return
    }
    sectionRefs.current[index]?.scrollIntoView({ behavior: 'smooth' })
  }

  function goNext() {
    if (currentIndex < SECTIONS.length - 1)
      sectionRefs.current[currentIndex + 1]?.scrollIntoView({ behavior: 'smooth' })
  }

  function goPrev() {
    if (currentIndex > 0)
      sectionRefs.current[currentIndex - 1]?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>

      {/* Persistent background — fades as soon as Our Story starts scrolling off */}
      {coverDismissed && <MainBackground hide={bgHidden} />}

      {/* Corner flowers fixed on top of scrolling content */}
      {coverDismissed && <CornerOverlay />}

      {/* Cover */}
      <AnimatePresence initial={false}>
        {!coverDismissed && (
          <Cover key="cover" onEnter={() => setCoverDismissed(true)} />
        )}
      </AnimatePresence>

      {/* All sections stacked — natural scroll */}
      {coverDismissed && (
        <div style={{ position: 'relative', zIndex: 1 }}>
          {SECTIONS.map((Section, i) => (
            <div key={i}>
              <div
                ref={el => { sectionRefs.current[i] = el }}
              >
                <Section
                  index={i}
                  onNext={i < SECTIONS.length - 1 ? goNext : null}
                  onPrev={i > 0 ? goPrev : null}
                />
              </div>
              {i < SECTIONS.length - 1 && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '0 24px',
                  maxWidth: '420px',
                  margin: '32px auto',
                }}>
                  <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.35))' }} />
                  <div style={{ width: '10px', height: '10px', background: '#0D5060', transform: 'rotate(45deg)', flexShrink: 0 }} />
                  <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(13,80,96,0.35))' }} />
                </div>
              )}
            </div>
          ))}

          {/* Footer */}
          <div style={{
            textAlign: 'center',
            padding: '40px 24px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', width: 'min(200px, 60vw)' }}>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(13,80,96,0.35))' }} />
              <div style={{ width: '6px', height: '6px', background: 'rgba(13,80,96,0.5)', transform: 'rotate(45deg)', flexShrink: 0 }} />
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(13,80,96,0.35))' }} />
            </div>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(8px, 1.8vw, 9px)',
              letterSpacing: '0.18em',
              color: 'rgba(13,80,96,0.7)',
              textTransform: 'uppercase',
            }}>
              Designed &amp; Developed by
            </p>
            <a
              href="https://vivahams.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(9px, 2vw, 10px)',
                letterSpacing: '0.22em',
                color: '#0D5060',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              vivahams.com
            </a>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(8px, 1.8vw, 9px)',
              letterSpacing: '0.12em',
              color: 'rgba(13,80,96,0.6)',
              marginTop: '4px',
            }}>
              © {new Date().getFullYear()} Vivahams. All rights reserved.
            </p>
          </div>
        </div>
      )}

      {/* Temple music + mute button */}
      {coverDismissed && <TempleMusic />}

      {/* Bell + Menu */}
      {coverDismissed && (
        <>
          <Bell onClick={() => setMenuOpen(o => !o)} menuOpen={menuOpen} />
          <Menu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            onNavigate={goTo}
            currentIndex={currentIndex}
          />
        </>
      )}
    </div>
  )
}
