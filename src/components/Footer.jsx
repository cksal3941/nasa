import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const LINKS = {
  'EXPLORE': ['Missions', 'Planets', 'Asteroids', 'Galaxies', 'Black Holes'],
  'SCIENCE':  ['Earth Science', 'Heliophysics', 'Astrophysics', 'Planetary Science', 'Research'],
  'CONNECT':  ['NASA TV', 'Podcasts', 'Social Media', 'Press Kits', 'Educators'],
  'AGENCY':   ['About NASA', 'Leadership', 'Centers', 'Budget', 'Careers'],
}

const SOCIALS = [
  { label: 'X',         icon: 'X',  color: '#e8f4f8' },
  { label: 'INSTAGRAM', icon: 'IG', color: '#e1306c' },
  { label: 'YOUTUBE',   icon: 'YT', color: '#ff0000' },
  { label: 'LINKEDIN',  icon: 'LI', color: '#0a66c2' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  return (
    <footer
      id="about"
      style={{
        background: 'linear-gradient(180deg, #050508 0%, #030306 100%)',
        borderTop: '1px solid rgba(124,58,237,0.15)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Stars bg */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        opacity: 0.04,
      }} />

      {/* Newsletter strip */}
      <div style={{
        borderBottom: '1px solid rgba(124,58,237,0.1)',
        padding: '64px 3rem',
        background: 'linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(6,182,212,0.04) 100%)',
        position: 'relative',
      }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '32px',
            }}
          >
            <div>
              <h3 style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 'clamp(20px, 3vw, 32px)',
                fontWeight: 800, color: '#f0f4ff',
                letterSpacing: '2px', marginBottom: '10px',
              }}>
                STAY IN ORBIT
              </h3>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '14px', color: '#4b5563',
                maxWidth: '400px', lineHeight: 1.7,
              }}>
                Get the latest missions, discoveries, and space news delivered directly to your inbox.
              </p>
            </div>

            {subscribed ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                  background: 'rgba(34,211,238,0.1)',
                  border: '1px solid rgba(34,211,238,0.3)',
                  borderRadius: '12px',
                  padding: '20px 32px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>🚀</div>
                <p style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '13px', color: '#22d3ee', letterSpacing: '2px',
                }}>
                  YOU'RE ON THE LAUNCHPAD
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0' }}>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(124,58,237,0.3)',
                    borderRight: 'none',
                    borderRadius: '8px 0 0 8px',
                    padding: '14px 20px',
                    color: '#f0f4ff',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '14px',
                    outline: 'none',
                    minWidth: '260px',
                  }}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                    border: 'none',
                    borderRadius: '0 8px 8px 0',
                    padding: '14px 28px',
                    color: '#fff',
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '2px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  SUBSCRIBE
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div style={{ padding: '72px 3rem 48px', maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr repeat(4, 1fr)',
          gap: '48px',
          marginBottom: '64px',
        }}>
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 900, fontSize: '15px', color: '#fff',
                boxShadow: '0 0 20px rgba(124,58,237,0.4)',
                flexShrink: 0,
              }}>
                N
              </div>
              <span style={{
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 700, fontSize: '18px',
                letterSpacing: '7px', color: '#f0f4ff',
              }}>
                NASA
              </span>
            </div>

            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '13px', color: '#374151',
              lineHeight: 1.8, marginBottom: '24px',
              maxWidth: '240px',
            }}>
              National Aeronautics and Space Administration. Exploring the universe for the benefit of all humankind.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {SOCIALS.map(s => (
                <motion.button
                  key={s.label}
                  whileHover={{ scale: 1.15, borderColor: s.color, color: s.color }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    width: 38, height: 38,
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#4b5563',
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '9px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  {s.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, items], colIdx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * (colIdx + 1) + 0.1, duration: 0.8 }}
            >
              <h4 style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '10px', fontWeight: 700,
                letterSpacing: '3px', color: '#a855f7',
                marginBottom: '20px',
              }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {items.map(item => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      whileHover={{ color: '#f0f4ff', x: 3 }}
                      style={{
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: '13px', color: '#374151',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        display: 'block',
                      }}
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '12px', color: '#1f2937',
            letterSpacing: '0.5px',
          }}>
            © 2026 NASA · National Aeronautics and Space Administration · All Rights Reserved
          </p>

          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Accessibility', 'FOIA', 'Inspector General'].map(link => (
              <motion.a
                key={link}
                href="#"
                whileHover={{ color: '#6b7280' }}
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '11px', color: '#1f2937',
                  textDecoration: 'none', transition: 'color 0.2s',
                }}
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.08, boxShadow: '0 0 20px rgba(124,58,237,0.4)', borderColor: '#7c3aed', color: '#a855f7' }}
            whileTap={{ scale: 0.94 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(124,58,237,0.25)',
              borderRadius: '6px',
              padding: '8px 18px',
              color: '#374151',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '10px',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            ↑ BACK TO TOP
          </motion.button>
        </motion.div>
      </div>
    </footer>
  )
}
