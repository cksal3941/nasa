import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'MISSIONS', href: '#missions' },
  { label: 'SCIENCE',  href: '#science'  },
  { label: 'TECHNOLOGY', href: '#technology' },
  { label: 'NEWS',    href: '#news'     },
  { label: 'ABOUT',   href: '#about'    },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '0 3rem',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled
          ? 'rgba(5, 5, 12, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(124, 58, 237, 0.18)'
          : 'none',
        transition: 'background 0.4s, border 0.4s, backdrop-filter 0.4s',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: 42, height: 42,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 900, fontSize: '15px', color: '#fff',
          boxShadow: '0 0 20px rgba(124, 58, 237, 0.5)',
        }}>
          N
        </div>
        <span style={{
          fontFamily: 'Orbitron, sans-serif',
          fontWeight: 700, fontSize: '19px',
          letterSpacing: '7px', color: '#f0f4ff',
        }}>
          NASA
        </span>
      </div>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        {navLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i + 0.4, duration: 0.5 }}
            whileHover={{ color: '#a855f7' }}
            style={{
              color: '#6b7280',
              textDecoration: 'none',
              fontSize: '12px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 500,
              letterSpacing: '2.5px',
              transition: 'color 0.25s',
            }}
          >
            {link.label}
          </motion.a>
        ))}

        <motion.button
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          whileHover={{
            scale: 1.06,
            boxShadow: '0 0 28px rgba(124, 58, 237, 0.55)',
          }}
          whileTap={{ scale: 0.94 }}
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            border: 'none',
            borderRadius: '7px',
            padding: '10px 26px',
            color: '#fff',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '2.5px',
            cursor: 'pointer',
          }}
        >
          LAUNCH
        </motion.button>
      </div>
    </motion.nav>
  )
}
