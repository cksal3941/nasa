import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const TECHS = [
  {
    id: 1,
    code: 'NTP-2026',
    title: 'Nuclear Thermal Propulsion',
    category: 'PROPULSION',
    description: 'Revolutionary engine technology that uses nuclear fission to heat propellant, cutting Mars travel time in half compared to chemical rockets.',
    specs: [
      { label: 'THRUST',       value: '111 kN'    },
      { label: 'ISP',          value: '900 s'     },
      { label: 'MASS RATIO',   value: '3.5×'      },
    ],
    progress: 68,
    color: '#f43f5e',
    icon: '⚛️',
    status: 'IN DEVELOPMENT',
  },
  {
    id: 2,
    code: 'MOXIE-II',
    title: 'Mars Oxygen ISRU',
    category: 'LIFE SUPPORT',
    description: 'In-Situ Resource Utilization system that converts Martian CO₂ into breathable oxygen and rocket propellant, enabling long-duration surface missions.',
    specs: [
      { label: 'O₂ OUTPUT',    value: '10 g/h'   },
      { label: 'PURITY',       value: '99.6%'     },
      { label: 'POWER',        value: '300 W'     },
    ],
    progress: 82,
    color: '#34d399',
    icon: '🫁',
    status: 'TESTING',
  },
  {
    id: 3,
    code: 'ALPHASAT-3',
    title: 'Deep Space Laser Comm',
    category: 'COMMUNICATIONS',
    description: 'Optical laser communication system achieving data rates 10–100× higher than radio frequency systems for deep space mission telemetry.',
    specs: [
      { label: 'DATA RATE',    value: '200 Mbps'  },
      { label: 'RANGE',        value: '400M km'   },
      { label: 'WAVELENGTH',   value: '1550 nm'   },
    ],
    progress: 91,
    color: '#22d3ee',
    icon: '📡',
    status: 'OPERATIONAL',
  },
  {
    id: 4,
    code: 'LUNARSOL-1',
    title: 'Lunar Solar Power Grid',
    category: 'ENERGY',
    description: 'Modular solar array system designed for permanent deployment at the lunar south pole, powering the Artemis base camp through two-week lunar nights.',
    specs: [
      { label: 'CAPACITY',     value: '10 kW'    },
      { label: 'EFFICIENCY',   value: '34.2%'    },
      { label: 'MASS',         value: '95 kg'    },
    ],
    progress: 55,
    color: '#f59e0b',
    icon: '☀️',
    status: 'IN DEVELOPMENT',
  },
  {
    id: 5,
    code: 'XSUIT-G4',
    title: 'xEMU Spacesuit Gen 4',
    category: 'HUMAN SYSTEMS',
    description: 'Next-generation Exploration Extravehicular Mobility Unit with enhanced dexterity, life support autonomy, and compatibility for both Moon and Mars environments.',
    specs: [
      { label: 'PRESSURE',     value: '8.3 psi'  },
      { label: 'O₂ DURATION',  value: '8 hrs'    },
      { label: 'MASS',         value: '130 kg'   },
    ],
    progress: 74,
    color: '#a855f7',
    icon: '🧑‍🚀',
    status: 'TESTING',
  },
]

const STATS = [
  { value: '18,000+', label: 'PATENTS HELD',        color: '#a855f7' },
  { value: '$24.8B',  label: 'ANNUAL BUDGET',       color: '#22d3ee' },
  { value: '17,000',  label: 'EMPLOYEES WORLDWIDE', color: '#34d399' },
  { value: '1,300+',  label: 'SPINOFF TECHNOLOGIES', color: '#f59e0b' },
]

/* ─── Tech Card ──────────────────────────────────────────────────── */
function TechCard({ tech, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e) => {
    const r = cardRef.current.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -6,
      y: ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  6,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px', flexShrink: 0, width: '320px' }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          boxShadow: hovered
            ? `0 20px 60px ${tech.color}30, 0 0 0 1px ${tech.color}25`
            : '0 4px 20px rgba(0,0,0,0.4)',
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        style={{
          background: 'rgba(8,8,22,0.85)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${hovered ? tech.color + '35' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: '16px',
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
          cursor: 'pointer',
          transition: 'border 0.3s',
        }}
      >
        {/* Top accent */}
        <div style={{
          height: '3px',
          background: `linear-gradient(90deg, transparent, ${tech.color}, transparent)`,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.3s',
        }} />

        <div style={{ padding: '24px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
            <div>
              <span style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '9px', letterSpacing: '2.5px',
                color: tech.color, display: 'block', marginBottom: '4px',
              }}>
                {tech.category}
              </span>
              <span style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '10px', color: '#374151', letterSpacing: '1px',
              }}>
                {tech.code}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
              <span style={{ fontSize: '22px' }}>{tech.icon}</span>
              <span style={{
                background: `${tech.color}18`,
                border: `1px solid ${tech.color}30`,
                borderRadius: '4px',
                padding: '2px 8px',
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '9px', color: tech.color, letterSpacing: '1px',
              }}>
                {tech.status}
              </span>
            </div>
          </div>

          <h3 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '16px', fontWeight: 700,
            color: '#f0f4ff', marginBottom: '12px',
            lineHeight: 1.3,
          }}>
            {tech.title}
          </h3>

          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px', color: '#6b7e99',
            lineHeight: 1.7, marginBottom: '20px',
          }}>
            {tech.description}
          </p>

          {/* Specs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            marginBottom: '20px',
          }}>
            {tech.specs.map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '10px 8px',
                textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '12px', fontWeight: 700,
                  color: tech.color, marginBottom: '4px',
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '8px', letterSpacing: '1.5px', color: '#374151',
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '9px', letterSpacing: '2px', color: '#374151' }}>
                DEVELOPMENT PROGRESS
              </span>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: tech.color }}>
                {tech.progress}%
              </span>
            </div>
            <div style={{ height: '2px', background: 'rgba(255,255,255,0.05)', borderRadius: '1px', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${tech.progress}%` } : {}}
                transition={{ delay: index * 0.1 + 0.5, duration: 1.2, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: `linear-gradient(90deg, ${tech.color}88, ${tech.color})`,
                  borderRadius: '1px',
                  boxShadow: `0 0 8px ${tech.color}60`,
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────── */
export default function Technology() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  return (
    <section
      id="technology"
      style={{
        padding: '130px 0 130px 3rem',
        background: 'linear-gradient(180deg, #07071a 0%, #050508 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bg grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }} />

      <div style={{ maxWidth: '1300px', marginRight: 'auto' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '56px',
            paddingRight: '3rem',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '11px', letterSpacing: '5px',
              color: '#a855f7', marginBottom: '14px',
            }}>
              ● INNOVATION PIPELINE
            </p>
            <h2 style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(28px, 4.5vw, 52px)',
              fontWeight: 800, color: '#f0f4ff',
              letterSpacing: '2px',
              textShadow: '0 0 50px rgba(168,85,247,0.25)',
            }}>
              TECHNOLOGY
            </h2>
          </div>

          {/* Arrow controls */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {['←', '→'].map((arrow, i) => (
              <motion.button
                key={arrow}
                onClick={() => scroll(i === 0 ? -1 : 1)}
                whileHover={{ scale: 1.1, borderColor: '#a855f7', color: '#a855f7' }}
                whileTap={{ scale: 0.92 }}
                style={{
                  width: 44, height: 44,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#4b5563',
                  fontFamily: 'monospace',
                  fontSize: '18px',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                {arrow}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          style={{
            display: 'flex',
            gap: '0',
            background: 'rgba(8,8,22,0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(124,58,237,0.15)',
            borderRadius: '12px',
            marginBottom: '48px',
            marginRight: '3rem',
            overflow: 'hidden',
          }}
        >
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              flex: 1,
              padding: '20px 16px',
              textAlign: 'center',
              borderRight: i < STATS.length - 1 ? '1px solid rgba(124,58,237,0.1)' : 'none',
            }}>
              <div style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 'clamp(18px, 2.5vw, 26px)',
                fontWeight: 800, color: s.color,
                textShadow: `0 0 20px ${s.color}50`,
                marginBottom: '4px',
              }}>
                {s.value}
              </div>
              <div style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '10px', letterSpacing: '2.5px', color: '#4b5563',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Horizontal scroll */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: '20px',
            overflowX: 'auto',
            paddingBottom: '16px',
            paddingRight: '3rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {TECHS.map((tech, i) => (
            <TechCard key={tech.id} tech={tech} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
