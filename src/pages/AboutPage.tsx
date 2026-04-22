import { useEffect, useRef } from 'react'
import Footer from '../components/Footer'
import { useReveal } from '../hooks/useReveal'
import styles from './AboutPage.module.css'

const ORBS = [
  { sx: 0.78, sy: 0.15, speed: 0.07, pull: 0.75 },
  { sx: 0.12, sy: 0.80, speed: 0.04, pull: 0.55 },
  { sx: 0.90, sy: 0.65, speed: 0.10, pull: 0.65 },
  { sx: 0.35, sy: 0.35, speed: 0.03, pull: 0.40 },
]

const photos = [
  '/project-images/pic 1.jpeg',
  '/project-images/pic 2.jpeg',
  '/project-images/pic 3.jpeg',
  '/project-images/pic 4.jpeg',
  '/project-images/pic 5.jpeg',
  '/project-images/pic 6.jpeg',
]

export default function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null)
  const meshRef    = useRef<HTMLDivElement>(null)
  const bioRef     = useReveal(0.05)
  const photosRef  = useReveal(0.05)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const section = sectionRef.current
    const mesh    = meshRef.current
    if (!section || !mesh) return

    const orbs  = ORBS.map(o => ({ x: o.sx, y: o.sy }))
    const mouse = { x: 0.5, y: 0.4 }
    let raf: number

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      mouse.x = (e.clientX - rect.left)  / rect.width
      mouse.y = (e.clientY - rect.top)   / rect.height
    }

    const tick = () => {
      ORBS.forEach((def, i) => {
        const tx = def.sx + (mouse.x - def.sx) * def.pull
        const ty = def.sy + (mouse.y - def.sy) * def.pull
        orbs[i].x += (tx - orbs[i].x) * def.speed
        orbs[i].y += (ty - orbs[i].y) * def.speed
        mesh.style.setProperty(`--ox${i}`, `${(orbs[i].x * 100).toFixed(2)}%`)
        mesh.style.setProperty(`--oy${i}`, `${(orbs[i].y * 100).toFixed(2)}%`)
      })
      raf = requestAnimationFrame(tick)
    }

    section.addEventListener('mousemove', onMouseMove)
    raf = requestAnimationFrame(tick)
    return () => {
      section.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={styles.page}>

      {/* ── Bio section — hero-style gradient background ── */}
      <section className={styles.bioSection} ref={sectionRef}>
        <div className={styles.mesh} ref={meshRef} />
        <div className={styles.dotGrid} />
        <div className={styles.grain} />
        <div className={styles.shield} />

        <div className={`${styles.bioInner} page-container`}>
          <div
            className={`${styles.bioCard} reveal`}
            ref={bioRef as React.RefObject<HTMLDivElement>}
          >
            {/* Photo placeholder */}
            <div className={styles.photoCol}>
              <img src="/project-images/headshot_square.jpeg" alt="Matthew Lee" className={styles.headshot} />
            </div>

            {/* Text */}
            <div className={styles.textCol}>
              <h1 className={styles.headline}>
                Hello!
              </h1>
              <p className={styles.body}>
                I build 0→1 intuitive user experiences. I’m a builder who enjoys tackling ambiguous, technically complex problems at the intersection of user-centered design, AI, and data science.               </p>
              <p className={styles.body}>
                Currently, I'm a Product Manager at <strong>Microsoft</strong> where I help engineering teams ship code more efficiently to the Windows OS. Previously, I co-founded a tech skincare startup called <strong>Dew</strong>, and worked as a PM intern at Microsoft, and a software engineer intern at F. Schumacher and Xaptum.
              </p>
              <p className={styles.body}>
                I'm based in NYC but I grew up in Appleton, Wisconsin (yes, the 🧀 state), and studied Computer Science at <strong>Brown University</strong>. Outside of work, I am really passionate about endurance sports, cooking, and rowing. 
              </p>
              <p className={styles.body}>
                Reach out on{' '}
                <a href="https://linkedin.com/in/mhlee304" target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
                {' '}or by{' '}
                <a href="mailto:mhlee304@gmail.com" className={styles.link}>email</a>
                {' '}— can't wait to meet you!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Photo strip ── */}
      <section className={styles.photosSection}>
        <div className={`${styles.photosInner} page-container`}>
          <p className={styles.sectionLabel}>Life outside work</p>
          <div
            className={`${styles.photoStrip} reveal`}
            ref={photosRef as React.RefObject<HTMLDivElement>}
          >
            {photos.map((src) => (
              <div key={src} className={styles.photoSlot}>
                <img src={src} alt="" className={styles.photoImg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
