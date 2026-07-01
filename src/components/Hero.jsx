import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ─── Custom Typewriter Hook ─────────────────────────────────────── */
function useTypewriter(words, typeSpeed = 75, deleteSpeed = 45, pause = 2200) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]

    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
      return
    }

    const t = setTimeout(() => {
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, deleting ? deleteSpeed : typeSpeed)
    return () => clearTimeout(t)
  }, [text, deleting, wordIdx, words, typeSpeed, deleteSpeed, pause])

  return text
}

/* ─── Custom CountUp Hook ────────────────────────────────────────── */
function useCountUp(end, duration = 2400, active = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = Date.now()
    const tick = () => {
      const p = Math.min((Date.now() - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * end))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [end, duration, active])
  return count
}

/* ─── Star Field Canvas ──────────────────────────────────────────── */
function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COLORS = [
      'rgba(224,231,255,', // white-blue
      'rgba(168,85,247,',  // purple
      'rgba(34,211,238,',  // cyan
    ]

    const stars = Array.from({ length: 380 }, () => ({
      x:     Math.random() * window.innerWidth,
      y:     Math.random() * window.innerHeight,
      r:     Math.random() * 1.6 + 0.2,
      speed: Math.random() * 0.02 + 0.004,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    let meteors = []
    let mTimer  = 0
    const spawnMeteor = () => ({
      x: Math.random() * canvas.width * 0.8,
      y: Math.random() * canvas.height * 0.4,
      vx: 7 + Math.random() * 6,
      vy: 3 + Math.random() * 3,
      len: 100 + Math.random() * 100,
      life: 1,
    })

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach(s => {
        s.phase += s.speed
        const a = (Math.sin(s.phase) + 1) * 0.38 + 0.22
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `${s.color}${a})`
        ctx.fill()
      })

      mTimer++
      if (mTimer > 210 + Math.random() * 250) {
        meteors.push(spawnMeteor())
        mTimer = 0
      }
      meteors = meteors.filter(m => m.life > 0)
      meteors.forEach(m => {
        const g = ctx.createLinearGradient(
          m.x, m.y,
          m.x - Math.cos(0.4) * m.len,
          m.y - Math.sin(0.4) * m.len,
        )
        g.addColorStop(0, `rgba(255,255,255,${m.life})`)
        g.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - Math.cos(0.4) * m.len, m.y - Math.sin(0.4) * m.len)
        ctx.strokeStyle = g
        ctx.lineWidth = 1.5
        ctx.stroke()
        m.x += m.vx; m.y += m.vy; m.life -= 0.018
      })

      animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
}

/* ─── Stat Item ──────────────────────────────────────────────────── */
function StatItem({ value, suffix, label, active, idx }) {
  const count = useCountUp(value, 2400, active)
  return (
    <div style={{
      flex: 1,
      padding: '30px 24px',
      textAlign: 'center',
      borderRight: idx < 2 ? '1px solid rgba(124,58,237,0.15)' : 'none',
    }}>
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 'clamp(26px, 3.5vw, 42px)',
        fontWeight: 800,
        background: 'linear-gradient(135deg, #a855f7, #22d3ee)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: 1,
        marginBottom: '8px',
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '11px',
        letterSpacing: '3px',
        color: '#4b5563',
      }}>
        {label}
      </div>
    </div>
  )
}

const WORDS  = ['UNIVERSE', 'GALAXY', 'COSMOS', 'UNKNOWN']
const STATS  = [
  { value: 65,  suffix: '+',  label: 'YEARS IN SPACE'  },
  { value: 237, suffix: '',   label: 'ACTIVE MISSIONS' },
  { value: 24,  suffix: 'B+', label: 'KM EXPLORED'     },
]

/* ─── Hero Section ───────────────────────────────────────────────── */
export default function Hero() {
  const typed = useTypewriter(WORDS)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #050508 0%, #0a0518 55%, #05080f 100%)',
      }}
    >
      <StarField />

      {/* Nebula glows */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '15%', left: '8%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', right: '8%',
          width: 420, height: 420,
          background: 'radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }} />
        <div style={{
          position: 'absolute', top: '45%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }} />
      </div>

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(124,58,237,0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,58,237,0.045) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
      }} />

      {/* Main content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        padding: '0 2rem',
        maxWidth: '1020px',
        width: '100%',
      }}>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '12px',
            letterSpacing: '5px',
            color: '#22d3ee',
            marginBottom: '28px',
          }}
        >
          SINCE 1958 · PUSHING THE BOUNDARIES OF EXPLORATION
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(44px, 7.5vw, 96px)',
            fontWeight: 900,
            lineHeight: 1,
            color: '#f0f4ff',
            marginBottom: '10px',
            textShadow: '0 0 80px rgba(168,85,247,0.35)',
          }}
        >
          EXPLORE THE
        </motion.h1>

        {/* Animated word with cursor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.75, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(44px, 7.5vw, 96px)',
            fontWeight: 900,
            lineHeight: 1.05,
            background: 'linear-gradient(135deg, #a855f7 0%, #22d3ee 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '36px',
            minHeight: '1.15em',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span>{typed}</span>
          <span style={{
            display: 'inline-block',
            width: '3px',
            height: '0.85em',
            background: 'linear-gradient(135deg, #a855f7, #22d3ee)',
            marginLeft: '2px',
            animation: 'blink 1s step-end infinite',
          }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '17px',
            color: '#6b7e99',
            maxWidth: '580px',
            margin: '0 auto 52px',
            lineHeight: 1.75,
          }}
        >
          America's civil space program — pioneering the future of human space
          exploration, scientific discovery, and aeronautics research.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '72px' }}
        >
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: '0 0 36px rgba(168,85,247,0.55)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              border: 'none',
              borderRadius: '8px',
              padding: '16px 38px',
              color: '#fff',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '2px',
              cursor: 'pointer',
            }}
          >
            EXPLORE MISSIONS
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.06,
              borderColor: '#a855f7',
              color: '#a855f7',
              boxShadow: '0 0 24px rgba(168,85,247,0.2)',
            }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(124,58,237,0.45)',
              borderRadius: '8px',
              padding: '16px 38px',
              color: '#6b7280',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            WATCH LIVE
          </motion.button>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.9 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            background: 'rgba(8,8,22,0.7)',
            backdropFilter: 'blur(24px)',
            borderRadius: '14px',
            border: '1px solid rgba(124,58,237,0.22)',
            overflow: 'hidden',
          }}
        >
          {STATS.map((s, i) => (
            <StatItem key={s.label} {...s} idx={i} active={inView} />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '10px',
          letterSpacing: '4px',
          color: '#374151',
        }}>
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '44px',
            background: 'linear-gradient(to bottom, #7c3aed, transparent)',
          }}
        />
      </motion.div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  )
}
