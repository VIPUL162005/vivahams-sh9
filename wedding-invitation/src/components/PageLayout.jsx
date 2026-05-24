import { motion } from 'framer-motion'

const STROKE = 'var(--gold-80)'
const FILL   = 'var(--gold-80)'

function makeIcon(s, children) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={STROKE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const SECTION_ICONS = {
  'Our Story':        s => makeIcon(s, <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>),
  'Countdown':        s => makeIcon(s, <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>),
  'Events Timeline':  s => makeIcon(s, <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>),
  'Gallery':          s => makeIcon(s, <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></>),
  'Venue':            s => makeIcon(s, <><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>),
  'RSVP':             s => makeIcon(s, <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>),
  'Contact':          s => makeIcon(s, <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>),
  'Live Stream':      s => makeIcon(s, <><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill={FILL} stroke="none"/></>),
  'Share Invitation': s => makeIcon(s, <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></>),
}

export default function PageLayout({ title, children, headerPaddingTop }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 1,
      }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        style={{
          paddingTop: headerPaddingTop ?? 'var(--section-pt)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {SECTION_ICONS[title] && (
            <div style={{ opacity: 0.9, display: 'flex', alignItems: 'center' }}>
              {SECTION_ICONS[title](20)}
            </div>
          )}
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(15px, 4vw, 18px)',
            fontWeight: '700',
            color: 'var(--gold)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}>
            {title}
          </span>
        </div>
        <div style={{
          width: '48px',
          height: '1px',
          marginTop: '4px',
          background: 'linear-gradient(to right, transparent, var(--gold-60), transparent)',
        }} />
      </motion.div>

      {/* Content */}
      <div style={{ flex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {children}
      </div>

    </div>
  )
}

