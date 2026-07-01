import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const missions = [
  {
    id: 'artemis',
    name: 'ARTEMIS III',
    subtitle: 'Return to the Moon',
    status: 'ACTIVE',
    statusColor: '#22d3ee',
    description:
      'The Artemis program will land the first woman and next man on the lunar south pole, paving the way for a sustainable human presence on the Moon.',
    launch: '2026',
    progress: 72,
    bg: 'linear-gradient(160deg, #0f0c29 0%, #302b63 60%, #1a1040 100%)',
    glow: 'rgba(139,92,246,0.35)',
    accent: '#a78bfa',
    target: 'LUNAR SOUTH POLE',
    distance: '384,400 KM',
    icon: '🌙',
  },
  {
    id: 'jwst',
    name: 'JAMES WEBB',
    subtitle: 'Space Telescope',
    status: 'OPERATIONAL',
    statusColor: '#4ade80',
    description:
      'The most powerful space telescope ever built — observing the universe\'s first galaxies formed after the Big Bang and searching for biosignatures.',
    launch: '2021',
    progress: 88,
    bg: 'linear-gradient(160deg, #050d1f 0%, #0b1e3d 60%, #081428 100%)',
    glow: 'rgba(6,182,212,0.35)',
    accent: '#22d3ee',
    target: 'L2 LAGRANGE POINT',
    distance: '1.5M KM',
    icon: '🔭',
  },
  {
    id: 'perseverance',
    name: 'PERSEVERANCE',
    subtitle: 'Mars Rover',
    status: 'ACTIVE',
    statusColor: '#fb923c',
    description:
      'Searching for signs of ancient microbial life, collecting rock and soil samples, and testing oxygen production technology on the Martian surface.',
    launch: '2020',
    progress: 65,
    bg: 'linear-gradient(160deg, #1a0800 0%, #3d1500 60%, #1f0a00 100%)',
    glow: 'rgba(251,146,60,0.35)',
    accent: '#fb923c',
    target: 'JEZERO CRATER, MARS',
    distance: '225M KM',
    icon: '🚀',
  },
  {
    id: 'voyager',
    name: 'VOYAGER 1',
    subtitle: 'Interstellar Mission',
    status: 'MONITORING',
    statusColor: '#c084fc',
    description:
      "Humanity's most distant spacecraft, now deep in interstellar space, still transmitting data from over 24 billion kilometers away after 47 years.",
    launch: '1977',
    progress: 100,
    bg: 'linear-gradient(160deg, #08070f 0%, #130f25 60%, #090714 100%)',
    glow: 'rgba(192,132,252,0.3)',
    accent: '#c084fc',
    target: 'INTERSTELLAR SPACE',
    distance: '24B KM',
    icon: '⭐',
  },
]

/* ─── Individual Card ────────────────────────────────────────────── */
function MissionCard({ mission, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  const handleMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    setTilt({
      x: ((e.clientY - cy) / (rect.height / 2)) * -8,
      y: ((e.clientX - cx) / (rect.width  / 2)) * 8,
    })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.13, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          boxShadow: hovered
            ? `0 24px 64px ${mission.glow}, 0 0 0 1px rgba(255,255,255,0.06)`
            : '0 4px 24px rgba(0,0,0,0.45)',
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        style={{
          background: mission.bg,
          borderRadius: '18px',
          border: '1px solid rgba(255,255,255,0.06)',
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          cursor: 'pointer',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top bar */}
        <div style={{
          padding: '18px 22px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: 8, height: 8,
              borderRadius: '50%',
              background: mission.statusColor,
              boxShadow: `0 0 10px ${mission.statusColor}`,
              animation: 'pulse-dot 2s infinite',
            }} />
            <span style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '10px',
              letterSpacing: '3px',
              color: mission.statusColor,
            }}>
              {mission.status}
            </span>
          </div>
          <span style={{ fontSize: '22px' }}>{mission.icon}</span>
        </div>

        {/* Body */}
        <div style={{ padding: '22px', flex: 1 }}>
          <h3 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '20px',
            fontWeight: 800,
            color: '#f0f4ff',
            marginBottom: '4px',
            letterSpacing: '1px',
          }}>
            {mission.name}
          </h3>
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '12px',
            color: '#4b5563',
            letterSpacing: '2.5px',
            marginBottom: '16px',
          }}>
            {mission.subtitle}
          </p>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            color: '#6b7e99',
            lineHeight: 1.75,
            marginBottom: '22px',
          }}>
            {mission.description}
          </p>

          {/* Meta */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            marginBottom: '22px',
          }}>
            {[
              { label: 'TARGET', value: mission.target },
              { label: 'DISTANCE', value: mission.distance },
            ].map(m => (
              <div key={m.label} style={{
                background: 'rgba(0,0,0,0.25)',
                borderRadius: '8px',
                padding: '10px 12px',
                border: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '9px',
                  letterSpacing: '2px',
                  color: '#374151',
                  marginBottom: '4px',
                }}>
                  {m.label}
                </div>
                <div style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '10px',
                  color: mission.accent,
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '7px',
            }}>
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '10px', letterSpacing: '2.5px',
                color: '#374151',
              }}>
                MISSION PROGRESS
              </span>
              <span style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '10px',
                color: mission.accent,
              }}>
                {mission.progress}%
              </span>
            </div>
            <div style={{
              height: '3px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${mission.progress}%` } : {}}
                transition={{ delay: index * 0.13 + 0.6, duration: 1.3, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${mission.accent}, #22d3ee)`,
                  borderRadius: '2px',
                  boxShadow: `0 0 12px ${mission.glow}`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 22px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '11px',
            color: '#374151',
          }}>
            LAUNCHED {mission.launch}
          </span>
          <motion.button
            whileHover={{ color: mission.accent, x: 3 }}
            style={{
              background: 'none',
              border: 'none',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '10px',
              color: '#4b5563',
              letterSpacing: '2px',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
          >
            VIEW MISSION →
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────── */
export default function LiveMissions() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  return (
    <section
      id="missions"
      style={{
        padding: '130px 3rem',
        background: 'linear-gradient(180deg, #050508 0%, #07071a 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: '40%', left: '25%',
        transform: 'translate(-50%,-50%)',
        width: 700, height: 700,
        background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85 }}
          style={{ marginBottom: '72px', textAlign: 'center' }}
        >
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '11px',
            letterSpacing: '5px',
            color: '#7c3aed',
            marginBottom: '18px',
          }}>
            ● LIVE TRACKING
          </p>
          <h2 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(30px, 5vw, 58px)',
            fontWeight: 800,
            color: '#f0f4ff',
            letterSpacing: '2px',
            marginBottom: '22px',
            textShadow: '0 0 60px rgba(168,85,247,0.25)',
          }}>
            ACTIVE MISSIONS
          </h2>
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '16px',
            color: '#4b5563',
            maxWidth: '540px',
            margin: '0 auto',
            lineHeight: 1.75,
          }}>
            Real-time tracking of humanity's most ambitious operations across
            our solar system and beyond.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '22px',
          alignItems: 'stretch',
        }}>
          {missions.map((m, i) => (
            <MissionCard key={m.id} mission={m} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '64px' }}
        >
          <motion.button
            whileHover={{
              scale: 1.04,
              boxShadow: '0 0 32px rgba(124,58,237,0.35)',
              borderColor: '#7c3aed',
              color: '#a855f7',
            }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(124,58,237,0.35)',
              borderRadius: '8px',
              padding: '14px 52px',
              color: '#6b7280',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '12px',
              letterSpacing: '3px',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            VIEW ALL MISSIONS
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
