import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const APOD = {
  date: 'JULY 1, 2026',
  title: 'Pillars of Creation — Webb\'s Infrared View',
  category: 'ASTRONOMY PICTURE OF THE DAY',
  description:
    'The James Webb Space Telescope has captured the iconic Pillars of Creation in mid-infrared light, revealing thousands of previously hidden stars embedded in the cosmic dust. These towering columns of gas and dust in the Eagle Nebula, some 6,500 light-years away, serve as stellar nurseries where new stars are continuously being born.',
  gradient: 'linear-gradient(160deg, #0a0520 0%, #1a0a3d 40%, #0d1a30 70%, #050815 100%)',
  tag: 'JAMES WEBB · M16 EAGLE NEBULA',
}

const NEWS = [
  {
    id: 1,
    category: 'ARTEMIS',
    title: 'NASA Confirms Artemis III Landing Site at Lunar South Pole',
    date: 'JUN 28, 2026',
    readTime: '4 MIN READ',
    gradient: 'linear-gradient(135deg, #0f0c29 0%, #24243e 100%)',
    accent: '#a78bfa',
    tag: 'MOON MISSION',
  },
  {
    id: 2,
    category: 'MARS',
    title: 'Perseverance Rover Discovers Organic Molecules in Jezero Crater',
    date: 'JUN 25, 2026',
    readTime: '6 MIN READ',
    gradient: 'linear-gradient(135deg, #1a0800 0%, #3d1500 100%)',
    accent: '#fb923c',
    tag: 'ASTROBIOLOGY',
  },
  {
    id: 3,
    category: 'TECHNOLOGY',
    title: 'NASA Tests Nuclear Thermal Propulsion Engine for Deep Space Travel',
    date: 'JUN 22, 2026',
    readTime: '5 MIN READ',
    gradient: 'linear-gradient(135deg, #051a14 0%, #0d3d28 100%)',
    accent: '#34d399',
    tag: 'PROPULSION',
  },
  {
    id: 4,
    category: 'SCIENCE',
    title: 'Webb Telescope Detects Water Vapor in Exoplanet Atmosphere',
    date: 'JUN 19, 2026',
    readTime: '7 MIN READ',
    gradient: 'linear-gradient(135deg, #050d1f 0%, #0b1e3d 100%)',
    accent: '#22d3ee',
    tag: 'EXOPLANETS',
  },
  {
    id: 5,
    category: 'ISS',
    title: 'International Space Station Crew Completes Record-Breaking Spacewalk',
    date: 'JUN 15, 2026',
    readTime: '3 MIN READ',
    gradient: 'linear-gradient(135deg, #0f0a1a 0%, #1e1040 100%)',
    accent: '#c084fc',
    tag: 'HUMAN SPACEFLIGHT',
  },
  {
    id: 6,
    category: 'VOYAGER',
    title: 'Voyager 1 Sends Unexpected Signal from Interstellar Space',
    date: 'JUN 10, 2026',
    readTime: '5 MIN READ',
    gradient: 'linear-gradient(135deg, #08070f 0%, #130f25 100%)',
    accent: '#818cf8',
    tag: 'DEEP SPACE',
  },
]

/* ─── APOD Feature Card ──────────────────────────────────────────── */
function APODCard({ inView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid rgba(168,85,247,0.2)',
        background: APOD.gradient,
        minHeight: '480px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        transition: 'box-shadow 0.4s',
        boxShadow: hovered
          ? '0 32px 80px rgba(168,85,247,0.35), 0 0 0 1px rgba(168,85,247,0.3)'
          : '0 8px 40px rgba(0,0,0,0.5)',
      }}
    >
      {/* Cosmic background layers */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 30% 40%, rgba(124,58,237,0.25) 0%, transparent 55%),
          radial-gradient(ellipse at 70% 60%, rgba(6,182,212,0.15) 0%, transparent 55%)
        `,
        transition: 'opacity 0.4s',
        opacity: hovered ? 1 : 0.7,
      }} />

      {/* Star dots layer */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        opacity: 0.12,
      }} />

      {/* Nebula visual */}
      <motion.div
        animate={hovered ? { scale: 1.04 } : { scale: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'absolute', top: '10%', right: '5%',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(168,85,247,0.35) 0%, rgba(34,211,238,0.2) 40%, transparent 70%)',
          filter: 'blur(30px)',
          borderRadius: '50%',
        }}
      />

      {/* Pillar of creation silhouette */}
      <div style={{
        position: 'absolute', top: 0, right: '10%', bottom: 0,
        width: '220px',
        background: 'linear-gradient(to bottom, rgba(60,20,100,0.6) 0%, rgba(100,40,180,0.4) 40%, transparent 100%)',
        clipPath: 'polygon(40% 0%, 60% 0%, 80% 60%, 100% 100%, 60% 80%, 40% 100%, 0% 60%)',
        filter: 'blur(2px)',
        opacity: 0.5,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        padding: '32px',
        background: 'linear-gradient(to top, rgba(5,5,20,0.97) 0%, rgba(5,5,20,0.6) 60%, transparent 100%)',
      }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            borderRadius: '4px',
            padding: '4px 12px',
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '9px',
            fontWeight: 700,
            letterSpacing: '2px',
            color: '#fff',
          }}>
            {APOD.category}
          </span>
          <span style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '4px',
            padding: '4px 12px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '10px',
            color: '#6b7280',
            letterSpacing: '1px',
          }}>
            {APOD.date}
          </span>
        </div>

        <h3 style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(18px, 2.5vw, 26px)',
          fontWeight: 800,
          color: '#f0f4ff',
          marginBottom: '14px',
          lineHeight: 1.3,
          letterSpacing: '0.5px',
          textShadow: '0 0 40px rgba(168,85,247,0.4)',
        }}>
          {APOD.title}
        </h3>

        <p style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '14px',
          color: '#6b7e99',
          lineHeight: 1.75,
          marginBottom: '22px',
          maxWidth: '480px',
        }}>
          {APOD.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '11px',
            color: '#a855f7',
            letterSpacing: '2px',
          }}>
            {APOD.tag}
          </span>
          <motion.button
            whileHover={{ x: 4 }}
            style={{
              background: 'none', border: 'none',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '11px', color: '#22d3ee',
              letterSpacing: '2px', cursor: 'pointer',
            }}
          >
            EXPLORE IMAGE →
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── News Card ──────────────────────────────────────────────────── */
function NewsCard({ item, index, inView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 + 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: item.gradient,
        borderRadius: '14px',
        border: `1px solid ${hovered ? item.accent + '40' : 'rgba(255,255,255,0.05)'}`,
        padding: '22px',
        cursor: 'pointer',
        transition: 'border 0.3s, box-shadow 0.3s, transform 0.3s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered
          ? `0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px ${item.accent}25`
          : '0 4px 16px rgba(0,0,0,0.3)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <span style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '9px',
          letterSpacing: '2.5px',
          color: item.accent,
          fontWeight: 700,
        }}>
          {item.category}
        </span>
        <span style={{
          background: `${item.accent}15`,
          border: `1px solid ${item.accent}30`,
          borderRadius: '3px',
          padding: '2px 8px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '9px',
          color: item.accent,
          letterSpacing: '1px',
          whiteSpace: 'nowrap',
        }}>
          {item.tag}
        </span>
      </div>

      <h4 style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '14px',
        fontWeight: 600,
        color: hovered ? '#f0f4ff' : '#c4cdd8',
        lineHeight: 1.55,
        marginBottom: '16px',
        transition: 'color 0.3s',
      }}>
        {item.title}
      </h4>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '12px',
      }}>
        <span style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '11px',
          color: '#374151',
        }}>
          {item.date}
        </span>
        <span style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '11px',
          color: '#374151',
        }}>
          {item.readTime}
        </span>
      </div>
    </motion.div>
  )
}

/* ─── Section ────────────────────────────────────────────────────── */
export default function NewsAPOD() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.06 })
  const [activeTab, setActiveTab] = useState('ALL')
  const TABS = ['ALL', 'MISSIONS', 'SCIENCE', 'TECHNOLOGY']

  return (
    <section
      id="news"
      style={{
        padding: '130px 3rem',
        background: 'linear-gradient(180deg, #07071a 0%, #050508 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bg glow */}
      <div style={{
        position: 'absolute', top: '30%', right: '10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85 }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '32px',
          }}>
            <div>
              <p style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: '11px', letterSpacing: '5px',
                color: '#22d3ee', marginBottom: '14px',
              }}>
                ● LATEST FROM NASA
              </p>
              <h2 style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 'clamp(28px, 4.5vw, 52px)',
                fontWeight: 800, color: '#f0f4ff',
                letterSpacing: '2px',
                textShadow: '0 0 50px rgba(34,211,238,0.2)',
              }}>
                NEWS & DISCOVERIES
              </h2>
            </div>

            {/* Tab filters */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: activeTab === tab
                      ? 'linear-gradient(135deg, #7c3aed, #06b6d4)'
                      : 'rgba(255,255,255,0.04)',
                    border: activeTab === tab
                      ? 'none'
                      : '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '6px',
                    padding: '8px 18px',
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '2px',
                    color: activeTab === tab ? '#fff' : '#4b5563',
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Layout: APOD left + news grid right */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          alignItems: 'start',
        }}>
          {/* APOD Featured */}
          <APODCard inView={inView} />

          {/* News Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '14px',
          }}>
            {NEWS.map((item, i) => (
              <NewsCard key={item.id} item={item} index={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '64px' }}
        >
          <motion.button
            whileHover={{
              scale: 1.04,
              boxShadow: '0 0 32px rgba(34,211,238,0.25)',
              borderColor: '#22d3ee',
              color: '#22d3ee',
            }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(34,211,238,0.3)',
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
            ALL NEWS & MEDIA
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
