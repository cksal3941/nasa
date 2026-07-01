import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ─── Animated Globe (Canvas) ────────────────────────────────────── */
function EarthGlobe() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const W = canvas.width  = 340
    const H = canvas.height = 340
    const cx = W / 2, cy = H / 2, R = 140
    let angle = 0, animId

    // Latitude/longitude grid + continent dots
    const continentDots = []
    // Rough continent outlines as lat/lon clusters
    const regions = [
      // North America
      ...Array.from({length:80}, () => [30+Math.random()*30, -120+Math.random()*60]),
      // Europe
      ...Array.from({length:50}, () => [45+Math.random()*20, 0+Math.random()*40]),
      // Africa
      ...Array.from({length:80}, () => [0+Math.random()*40-20, 15+Math.random()*45]),
      // Asia
      ...Array.from({length:120}, () => [15+Math.random()*55, 60+Math.random()*100]),
      // South America
      ...Array.from({length:60}, () => [-35+Math.random()*45, -75+Math.random()*35]),
      // Australia
      ...Array.from({length:40}, () => [-30+Math.random()*20, 115+Math.random()*30]),
    ]
    regions.forEach(([lat, lon]) => {
      continentDots.push({ lat: lat * Math.PI / 180, lon: lon * Math.PI / 180 })
    })

    // Satellites
    const sats = Array.from({ length: 18 }, (_, i) => ({
      orbit: 0.6 + Math.random() * 0.6,
      inclination: Math.random() * Math.PI,
      phase: (i / 18) * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.006,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // Atmosphere glow
      const atmGrad = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35)
      atmGrad.addColorStop(0, 'rgba(34,211,238,0.10)')
      atmGrad.addColorStop(0.5, 'rgba(124,58,237,0.07)')
      atmGrad.addColorStop(1, 'transparent')
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2)
      ctx.fillStyle = atmGrad
      ctx.fill()

      // Ocean
      const oceanGrad = ctx.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R)
      oceanGrad.addColorStop(0, '#0d2a4a')
      oceanGrad.addColorStop(0.5, '#071828')
      oceanGrad.addColorStop(1, '#030d18')
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = oceanGrad
      ctx.fill()

      // Grid lines
      ctx.strokeStyle = 'rgba(34,211,238,0.06)'
      ctx.lineWidth = 0.5
      for (let lat = -80; lat <= 80; lat += 20) {
        const latR = lat * Math.PI / 180
        ctx.beginPath()
        for (let lon = -180; lon <= 180; lon += 2) {
          const lonR = (lon * Math.PI / 180) + angle
          const cosLat = Math.cos(latR)
          const x3 = Math.cos(lonR) * cosLat
          const y3 = Math.sin(latR)
          const z3 = Math.sin(lonR) * cosLat
          if (z3 < 0) continue
          const px = cx + x3 * R
          const py = cy - y3 * R
          lon === -180 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
        }
        ctx.stroke()
      }
      for (let lon = -180; lon < 180; lon += 30) {
        const lonR = (lon * Math.PI / 180) + angle
        ctx.beginPath()
        for (let lat = -90; lat <= 90; lat += 2) {
          const latR = lat * Math.PI / 180
          const cosLat = Math.cos(latR)
          const x3 = Math.cos(lonR) * cosLat
          const y3 = Math.sin(latR)
          const z3 = Math.sin(lonR) * cosLat
          if (z3 < 0) continue
          const px = cx + x3 * R
          const py = cy - y3 * R
          lat === -90 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
        }
        ctx.stroke()
      }

      // Continent dots
      continentDots.forEach(({ lat, lon }) => {
        const lonShifted = lon + angle
        const x3 = Math.cos(lonShifted) * Math.cos(lat)
        const y3 = Math.sin(lat)
        const z3 = Math.sin(lonShifted) * Math.cos(lat)
        if (z3 < 0) return
        const px = cx + x3 * R
        const py = cy - y3 * R
        const bright = 0.3 + z3 * 0.5
        ctx.beginPath()
        ctx.arc(px, py, 1.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(52,211,153,${bright})`
        ctx.fill()
      })

      // Satellites
      sats.forEach(s => {
        s.phase += s.speed
        const orbitR = R * s.orbit
        const x = cx + Math.cos(s.phase) * orbitR
        const y = cy + Math.sin(s.phase) * orbitR * Math.cos(s.inclination)

        // Orbit arc
        ctx.beginPath()
        ctx.ellipse(cx, cy, orbitR, orbitR * Math.abs(Math.cos(s.inclination)), 0, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(124,58,237,0.08)'
        ctx.lineWidth = 0.5
        ctx.stroke()

        // Sat dot
        ctx.beginPath()
        ctx.arc(x, y, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = '#22d3ee'
        ctx.fill()
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(34,211,238,0.15)'
        ctx.fill()
      })

      // Globe edge highlight
      const edgeGrad = ctx.createRadialGradient(cx - 45, cy - 45, R * 0.5, cx, cy, R)
      edgeGrad.addColorStop(0, 'rgba(34,211,238,0.04)')
      edgeGrad.addColorStop(0.85, 'transparent')
      edgeGrad.addColorStop(1, 'rgba(124,58,237,0.2)')
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = edgeGrad
      ctx.fill()

      // Clip to circle
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.clip()
      ctx.restore()

      angle += 0.003
      animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        borderRadius: '50%',
        boxShadow: '0 0 60px rgba(34,211,238,0.18), 0 0 120px rgba(124,58,237,0.12)',
        display: 'block',
      }}
    />
  )
}

/* ─── Live Metric Card ───────────────────────────────────────────── */
function MetricCard({ label, value, unit, sub, color, delay, inView, pulse }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!pulse) return
    const iv = setInterval(() => {
      const delta = (Math.random() - 0.5) * 0.4
      setDisplay(v => (parseFloat(v) + delta).toFixed(typeof value === 'string' && value.includes('.') ? 2 : 0))
    }, 2800)
    return () => clearInterval(iv)
  }, [pulse])

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'rgba(8,8,22,0.7)',
        backdropFilter: 'blur(16px)',
        border: `1px solid ${color}22`,
        borderRadius: '12px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        opacity: 0.6,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <span style={{
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: '10px', letterSpacing: '2.5px',
          color: '#374151',
        }}>
          {label}
        </span>
        {pulse && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '5px',
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%',
              background: color,
              boxShadow: `0 0 6px ${color}`,
              animation: 'pulse-dot 1.5s infinite',
            }} />
            <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '9px', color, letterSpacing: '1px' }}>LIVE</span>
          </div>
        )}
      </div>

      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 'clamp(20px, 2.5vw, 28px)',
        fontWeight: 800,
        color,
        lineHeight: 1,
        marginBottom: '4px',
        textShadow: `0 0 20px ${color}55`,
      }}>
        {display}
        <span style={{ fontSize: '14px', fontWeight: 500, color: `${color}aa`, marginLeft: '4px' }}>
          {unit}
        </span>
      </div>

      <div style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '11px', color: '#4b5563',
      }}>
        {sub}
      </div>
    </motion.div>
  )
}

const METRICS = [
  { label: 'ISS ALTITUDE',     value: '408.3', unit: 'km',   sub: 'Low Earth Orbit',          color: '#22d3ee', pulse: true  },
  { label: 'ISS SPEED',        value: '27,600', unit: 'km/h', sub: 'Orbital velocity',         color: '#a855f7', pulse: false },
  { label: 'EARTH TEMP ANOM.', value: '+1.42',  unit: '°C',  sub: 'Above 1951–1980 baseline', color: '#fb923c', pulse: true  },
  { label: 'CO₂ CONCENTRATION',value: '424.8',  unit: 'ppm', sub: 'Mauna Loa Observatory',    color: '#f43f5e', pulse: true  },
  { label: 'ACTIVE SATELLITES', value: '9,800', unit: '',    sub: 'In Earth orbit (2026)',     color: '#34d399', pulse: false },
  { label: 'ASTRONAUTS IN SPACE', value: '7',   unit: '',    sub: 'Aboard ISS & stations',    color: '#818cf8', pulse: false },
]

/* ─── Section ────────────────────────────────────────────────────── */
export default function EarthData() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="earth"
      style={{
        padding: '130px 3rem',
        background: 'linear-gradient(180deg, #050508 0%, #07071a 50%, #050508 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Bg glow */}
      <div style={{
        position: 'absolute', top: '50%', right: '5%',
        transform: 'translateY(-50%)',
        width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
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
          style={{ marginBottom: '72px', textAlign: 'center' }}
        >
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '11px', letterSpacing: '5px',
            color: '#22d3ee', marginBottom: '16px',
          }}>
            ● REAL-TIME MONITORING
          </p>
          <h2 style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(28px, 4.5vw, 52px)',
            fontWeight: 800, color: '#f0f4ff',
            letterSpacing: '2px', marginBottom: '16px',
            textShadow: '0 0 50px rgba(34,211,238,0.2)',
          }}>
            EARTH LIVE DATA
          </h2>
          <p style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '15px', color: '#4b5563',
            maxWidth: '500px', margin: '0 auto', lineHeight: 1.75,
          }}>
            Live telemetry from NASA satellites and ground stations monitoring our planet in real time.
          </p>
        </motion.div>

        {/* Main layout: Globe + Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '340px 1fr',
          gap: '48px',
          alignItems: 'center',
        }}>
          {/* Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <EarthGlobe />
          </motion.div>

          {/* Metrics */}
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '14px',
            }}>
              {METRICS.map((m, i) => (
                <MetricCard key={m.label} {...m} delay={i * 0.1 + 0.3} inView={inView} />
              ))}
            </div>

            {/* ISS Track Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.7 }}
              style={{
                marginTop: '14px',
                background: 'rgba(8,8,22,0.7)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(34,211,238,0.15)',
                borderRadius: '12px',
                padding: '18px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <span style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '10px', letterSpacing: '2px',
                    color: '#4b5563',
                  }}>
                    ISS ORBITAL PROGRESS (CURRENT PASS)
                  </span>
                  <span style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '10px', color: '#22d3ee',
                  }}>
                    92 MIN / ORBIT
                  </span>
                </div>
                <div style={{ height: '3px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: '67%' } : {}}
                    transition={{ delay: 1.1, duration: 1.4, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #7c3aed, #22d3ee)',
                      borderRadius: '2px',
                      boxShadow: '0 0 12px rgba(34,211,238,0.5)',
                    }}
                  />
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '18px', fontWeight: 800,
                  color: '#22d3ee', lineHeight: 1,
                  textShadow: '0 0 15px rgba(34,211,238,0.5)',
                }}>
                  #18
                </div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '9px', color: '#374151', letterSpacing: '1px' }}>
                  ORBIT TODAY
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
