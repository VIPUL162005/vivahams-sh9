import { useRef, useEffect } from 'react'
import { WEDDING_CONFIG } from '../config'

const HIDDEN_OPACITY = WEDDING_CONFIG.backgroundScroll?.hiddenOpacity ?? 0.1

export default function MainBackground({ hide = false }) {
  const mainRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    function update() {
      if (!mainRef.current || !bgRef.current) return
      const ratio = window.innerWidth / window.innerHeight
      const desktop = window.innerWidth >= 768
      if (!desktop) {
        mainRef.current.style.backgroundImage = "url('/assets/main-portrait.webp')"
        mainRef.current.style.backgroundPosition = 'center top'
        mainRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundImage = "url('/assets/bg-p.webp')"
        bgRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundPosition = 'center top'
      } else if (ratio > 2.0) {
        mainRef.current.style.backgroundImage = "url('/assets/main-landscape21.webp')"
        mainRef.current.style.backgroundPosition = 'center center'
        mainRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundImage = "url('/assets/bg-l.webp')"
        bgRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundPosition = 'center center'
      } else {
        mainRef.current.style.backgroundImage = "url('/assets/main-landscape16.webp')"
        mainRef.current.style.backgroundPosition = 'center center'
        mainRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundImage = "url('/assets/bg-l.webp')"
        bgRef.current.style.backgroundSize = 'cover'
        bgRef.current.style.backgroundPosition = 'center center'
      }
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <>
      {/* Persistent texture background — always visible */}
      <div
        ref={bgRef}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* Main decorative background — fades out on scroll */}
      <div
        ref={mainRef}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundRepeat: 'no-repeat',
          zIndex: 0,
          opacity: hide ? HIDDEN_OPACITY : 1,
          transition: 'opacity 0.8s ease',
          pointerEvents: 'none',
        }}
      />
    </>
  )
}
