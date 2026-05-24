import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const PHOTOS = WEDDING_CONFIG.galleryPhotos

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

const ChevronIcon = ({ dir }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {dir === 'left'
      ? <polyline points="15 18 9 12 15 6" />
      : <polyline points="9 18 15 12 9 6" />}
  </svg>
)

function Lightbox({ photos, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex)

  const prev = useCallback(() => setIdx(i => (i - 1 + photos.length) % photos.length), [photos.length])
  const next = useCallback(() => setIdx(i => (i + 1) % photos.length), [photos.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  const btnStyle = {
    background: 'var(--lotus-paper-strong)',
    border: '1px solid var(--lotus-border)',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: 'var(--text-gold)',
    flexShrink: 0,
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
    background: 'rgba(205,232,239,0.94)',
    backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      {/* Close */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'var(--lotus-paper-strong)',
          border: '1px solid var(--lotus-border)',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--text-gold)',
          zIndex: 1,
        }}
      >
        <CloseIcon />
      </button>

      {/* Counter */}
      <span style={{
        position: 'absolute',
        top: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(9px, 2.5vw, 11px)',
        letterSpacing: '0.28em',
        color: 'var(--text-cream)',
        textTransform: 'uppercase',
      }}>
        {idx + 1} / {photos.length}
      </span>

      {/* Prev / image / next */}
      <div
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', maxWidth: '100%', maxHeight: '100%' }}
      >
        {/* Prev arrow — absolutely positioned left */}
        <button
          style={{ ...btnStyle, position: 'absolute', left: '8px', zIndex: 2 }}
          onClick={prev}
        >
          <ChevronIcon dir="left" />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={photos[idx].src}
            alt={photos[idx].alt}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            style={{
              maxWidth: 'min(92vw, 700px)',
              maxHeight: '75vh',
              objectFit: 'contain',
              borderRadius: '6px',
              border: '1px solid var(--lotus-border)',
              display: 'block',
            }}
          />
        </AnimatePresence>

        {/* Next arrow — absolutely positioned right */}
        <button
          style={{ ...btnStyle, position: 'absolute', right: '8px', zIndex: 2 }}
          onClick={next}
        >
          <ChevronIcon dir="right" />
        </button>
      </div>

      {/* Caption */}
      <span style={{
        position: 'absolute',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(9px, 2.5vw, 11px)',
        letterSpacing: '0.22em',
        color: 'var(--text-cream)',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        maxWidth: '80vw',
        textOverflow: 'ellipsis',
      }}>
        {photos[idx].alt}
      </span>
    </motion.div>
  )
}

export default function Gallery({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <PageLayout index={index} title="Gallery" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        width: '100%',
        padding: '16px 24px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
      }}>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(9px, 2.5vw, 11px)',
            letterSpacing: '0.22em',
            color: 'var(--text-cream)',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          Moments We Treasure
        </motion.p>

        {/* Masonry grid — flex columns avoids multi-column compositing issues */}
        <div style={{
          width: '100%',
          maxWidth: isDesktop ? '840px' : '96vw',
          display: 'flex',
          gap: '10px',
          alignItems: 'flex-start',
        }}>
          {Array.from({ length: isDesktop ? 3 : 2 }).map((_, col) => (
            <div key={col} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {PHOTOS.filter((_, i) => i % (isDesktop ? 3 : 2) === col).map((photo) => {
                const i = PHOTOS.indexOf(photo)
                return (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: 0.06 * i }}
                    onClick={() => setLightboxIdx(i)}
                    style={{
                      position: 'relative',
                      cursor: 'pointer',
                      borderRadius: '6px',
                      overflow: 'hidden',
                      border: '1px solid var(--lotus-border-soft)',
                      boxShadow: '0 8px 22px rgba(13,80,96,0.14)',
                      isolation: 'isolate',
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      style={{
                        width: '100%',
                        display: 'block',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease, filter 0.3s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.transform = 'scale(1.04)'
                        e.currentTarget.style.filter = 'brightness(1.1)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = ''
                        e.currentTarget.style.filter = ''
                      }}
                    />

                    {/* Hover overlay */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(13,80,96,0.58) 0%, transparent 62%)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: '10px',
                      opacity: 0,
                      transition: 'opacity 0.3s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '0'}
                    >
                      <span style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '8px',
                        letterSpacing: '0.2em',
                        color: 'var(--text-cream)',
                        textTransform: 'uppercase',
                      }}>
                        {photo.alt}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            photos={PHOTOS}
            startIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
          />
        )}
      </AnimatePresence>
    </PageLayout>
  )
}
