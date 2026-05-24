import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageLayout from '../PageLayout'
import { WEDDING_CONFIG } from '../../config'

const Row = ({ icon, label, value, href, isDesktop, delay }) => (
  <motion.a
    href={href}
    target={href?.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay }}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: isDesktop ? '16px 20px' : '14px 16px',
      background: 'var(--lotus-chip-bg)',
      border: '1px solid var(--lotus-border-soft)',
      borderRadius: '10px',
      textDecoration: 'none',
      cursor: href ? 'pointer' : 'default',
      transition: 'border-color 0.2s, background 0.2s',
    }}
  >
    {/* Icon circle */}
    <div style={{
      flexShrink: 0,
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      background: 'var(--lotus-pink-soft)',
      border: '1px solid rgba(217,139,164,0.34)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {icon}
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
      <span style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--type-overline)',
        letterSpacing: '0.28em',
        color: 'var(--text-cream)',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'var(--type-subhead)',
        color: 'var(--text-gold)',
        letterSpacing: '0.06em',
        wordBreak: 'break-all',
      }}>
        {value}
      </span>
    </div>
  </motion.a>
)

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
  </svg>
)

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const InstaIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" style={{ fill: 'var(--text-gold)' }}/>
  </svg>
)

export default function Contact({ index, onNext, onPrev }) {
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth >= 768)
  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const { contact, groom, bride } = WEDDING_CONFIG

  return (
    <PageLayout index={index} title="Contact" onNext={onNext} onPrev={onPrev}>
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 24px 60px',
        width: '100%',
        gap: isDesktop ? '32px' : '24px',
      }}>

        {/* Unified lotus paper card */}
        <div style={{
          width: '100%',
          maxWidth: 'var(--content-w-wide)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          borderRadius: '14px',
          background: 'var(--lotus-card-bg)',
          border: '1px solid var(--lotus-border)',
          boxShadow: 'var(--lotus-shadow)',
          padding: isDesktop ? '32px 36px' : '24px 20px',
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
            We'd Love to Hear from You
          </motion.p>

          {/* Contact rows */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Row
              icon={<PhoneIcon />}
              label={groom}
              value={contact.phone1}
              href={`tel:${contact.phone1.replace(/\s/g, '')}`}
              isDesktop={isDesktop}
              delay={0.25}
            />
            <Row
              icon={<PhoneIcon />}
              label={bride}
              value={contact.phone2}
              href={`tel:${contact.phone2.replace(/\s/g, '')}`}
              isDesktop={isDesktop}
              delay={0.35}
            />
            <Row
              icon={<MailIcon />}
              label="Email"
              value={contact.email}
              href={`mailto:${contact.email}`}
              isDesktop={isDesktop}
              delay={0.45}
            />
            <Row
              icon={<InstaIcon />}
              label="Instagram"
              value={contact.instagram}
              href={`https://instagram.com/${contact.instagram.replace('@', '')}`}
              isDesktop={isDesktop}
              delay={0.55}
            />
          </div>

          {/* Closing note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              textAlign: 'center',
              maxWidth: isDesktop ? '440px' : '92vw',
            }}
          >
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, var(--lotus-pink), transparent)' }} />
            <p style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'var(--type-body)',
              fontStyle: 'italic',
              color: 'var(--text-cream)',
              lineHeight: '1.9',
            }}>
              "For questions, directions, or just to share your excitement — we're always a message away."
            </p>
          </motion.div>

        </div>

      </div>
    </PageLayout>
  )
}
