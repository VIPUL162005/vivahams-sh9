export default function CornerOverlay() {
  return (
    <img
      src="/assets/corner-overlay.png"
      onError={e => { e.currentTarget.style.display = 'none' }}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    />
  )
}
