import { useEffect, useRef } from 'react'
import { experience } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import styles from './Hero.module.css'

// Four gradient orbs at different speeds create a parallax depth effect
const ORBS = [
  { sx: 0.72, sy: 0.18, speed: 0.09, pull: 0.82 }, // primary — snappiest, follows tightly
  { sx: 0.18, sy: 0.72, speed: 0.05, pull: 0.62 }, // slower, pulls less
  { sx: 0.88, sy: 0.62, speed: 0.12, pull: 0.72 }, // mid-right, fast
  { sx: 0.38, sy: 0.38, speed: 0.03, pull: 0.42 }, // sluggish background layer
]

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const meshRef = useRef<HTMLDivElement>(null)
  const headlineRef = useReveal(0.05)
  const expRef = useReveal(0.05)

  useEffect(() => {
    const hero = heroRef.current
    const mesh = meshRef.current
    if (!hero || !mesh) return

    // Current orb positions (normalized 0-1)
    const orbs = ORBS.map(o => ({ x: o.sx, y: o.sy }))
    const mouse = { x: 0.5, y: 0.3 }
    let raf: number

    const onMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      mouse.x = (e.clientX - rect.left) / rect.width
      mouse.y = (e.clientY - rect.top) / rect.height
    }

    const tick = () => {
      ORBS.forEach((def, i) => {
        // Each orb lerps toward a weighted blend of its starting position and the cursor
        const tx = def.sx + (mouse.x - def.sx) * def.pull
        const ty = def.sy + (mouse.y - def.sy) * def.pull
        orbs[i].x += (tx - orbs[i].x) * def.speed
        orbs[i].y += (ty - orbs[i].y) * def.speed
        mesh.style.setProperty(`--ox${i}`, `${(orbs[i].x * 100).toFixed(2)}%`)
        mesh.style.setProperty(`--oy${i}`, `${(orbs[i].y * 100).toFixed(2)}%`)
      })
      raf = requestAnimationFrame(tick)
    }

    hero.addEventListener('mousemove', onMouseMove)
    raf = requestAnimationFrame(tick)
    return () => {
      hero.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* ── Animated gradient mesh ── */}
      <div className={styles.mesh} ref={meshRef} />
      {/* ── Dot grid texture ── */}
      <div className={styles.dotGrid} />
      {/* ── Noise grain overlay ── */}
      <div className={styles.grain} />

      <div className={`${styles.inner} page-container`}>
        {/* Left: headline */}
        <div
          className={`${styles.headlineWrap} reveal`}
          ref={headlineRef as React.RefObject<HTMLDivElement>}
        >
          <h1 className={styles.headline}>
            Hi! I'm Matthew 
          </h1>
          <p className={styles.bio}>
            Product Manager shipping 0→1 AI-driven features, product-led growth, &amp; intuitive user experiences.
             <br></br>Currently building at <strong>Microsoft</strong>.
          </p>
        </div>

        {/* Right: experience */}
        <div
          className={`${styles.expWrap} reveal reveal-delay-2`}
          ref={expRef as React.RefObject<HTMLDivElement>}
        >
          <div className={styles.expList}>
            {experience.map((e, i) => (
              <div key={i} className={styles.expRow}>
                <span className={styles.expYear}>{e.year}</span>
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className={styles.expCompany}>
                    {e.company}
                  </a>
                ) : (
                  <span className={styles.expCompany}>{e.company}</span>
                )}
                <span className={styles.expRole}>{e.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
