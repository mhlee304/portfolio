import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Project } from '../data/content'
import {
  CopilotAnimation,
  FarAnimation,
  DisclosureAnimation,
  DewAnimation,
  CarianAnimation,
  QuickInkAnimation,
  XaptumAnimation,
  YaleAnimation,
  SpotifyAnimation,
  SearchEngineAnimation,
} from './ProjectAnimations'
import styles from './ProjectCard.module.css'

// ── Hero palette — 4 corner colors for bilinear interpolation ──
// Matches the hero gradient orbs: cyan, yellow, blue, green
const CORNERS = {
  tl: [99,  216, 255], // cyan
  tr: [222, 255, 73],  // yellow
  bl: [0,   174, 255], // blue
  br: [136, 255, 85],  // green
}

function lerpColor(x: number, y: number): string {
  const r = Math.round(
    CORNERS.tl[0] * (1-x)*(1-y) + CORNERS.tr[0] * x*(1-y) +
    CORNERS.bl[0] * (1-x)*y     + CORNERS.br[0] * x*y
  )
  const g = Math.round(
    CORNERS.tl[1] * (1-x)*(1-y) + CORNERS.tr[1] * x*(1-y) +
    CORNERS.bl[1] * (1-x)*y     + CORNERS.br[1] * x*y
  )
  const b = Math.round(
    CORNERS.tl[2] * (1-x)*(1-y) + CORNERS.tr[2] * x*(1-y) +
    CORNERS.bl[2] * (1-x)*y     + CORNERS.br[2] * x*y
  )
  return `${r},${g},${b}`
}

interface Props {
  project: Project
}

function AnimationSwitch({ project }: { project: Project }) {
  const p = {
    accent: project.accent,
    accentMid: project.accentMid,
    accentLight: project.accentLight,
  }
  switch (project.animationType) {
    case 'copilot':       return <CopilotAnimation {...p} />
    case 'far':          return <FarAnimation {...p} />
    case 'disclosure':   return <DisclosureAnimation {...p} />
    case 'dew':          return <DewAnimation {...p} />
    case 'carian':       return <CarianAnimation {...p} />
    case 'quickink':     return <QuickInkAnimation {...p} />
    case 'xaptum':       return <XaptumAnimation {...p} />
    case 'yale':         return <YaleAnimation {...p} />
    case 'spotify':      return <SpotifyAnimation {...p} />
    case 'searchengine': return <SearchEngineAnimation {...p} />
  }
}

export default function ProjectCard({ project }: Props) {
  const cardRef = useRef<HTMLElement>(null)
  const isNewLayout = Boolean(project.visualTitle)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    // Current interpolated color (lerped toward target)
    let current = { x: 0.5, y: 0.5 }
    let target  = { x: 0.5, y: 0.5 }
    let raf: number
    let hovering = false

    const tick = () => {
      current.x += (target.x - current.x) * 0.08
      current.y += (target.y - current.y) * 0.08

      const rgb = lerpColor(current.x, current.y)
      card.style.setProperty('--glow-rgb', rgb)

      if (hovering) raf = requestAnimationFrame(tick)
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top)  / rect.height
      target.x = Math.max(0, Math.min(1, x))
      target.y = Math.max(0, Math.min(1, y))

      // 3D tilt
      const dx = (x - 0.5) * 2
      const dy = (y - 0.5) * 2
      card.style.transform = `perspective(900px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg) translateY(-4px)`
    }

    const onMouseEnter = () => {
      hovering = true
      card.style.setProperty('--glow-opacity', '1')
      raf = requestAnimationFrame(tick)
    }

    const onMouseLeave = () => {
      hovering = false
      cancelAnimationFrame(raf)
      card.style.transform = ''
      card.style.setProperty('--glow-opacity', '0')
    }

    card.addEventListener('mousemove', onMouseMove)
    card.addEventListener('mouseenter', onMouseEnter)
    card.addEventListener('mouseleave', onMouseLeave)
    return () => {
      card.removeEventListener('mousemove', onMouseMove)
      card.removeEventListener('mouseenter', onMouseEnter)
      card.removeEventListener('mouseleave', onMouseLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  const cardInner = (
    <article
      ref={cardRef}
      className={`${styles.card} reveal`}
      data-cursor-project
    >
      {/* Visual panel */}
      <div className={styles.visual}>
        {project.nda && <span className={styles.ndaBadge}>NDA</span>}
        {project.image ? (
          /\.(mp4|mov|webm)$/i.test(project.image) ? (
            <video
              src={project.image}
              className={styles.coverImage}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img src={project.image} alt={project.title} className={styles.coverImage} />
          )
        ) : (
          <AnimationSwitch project={project} />
        )}
      </div>

      {/* Content */}
      <div className={styles.content}>
        {isNewLayout ? (
          <>
            <h3 className={styles.headline}>{project.headline}</h3>
            {project.subheader  && <p className={styles.subheader}>{project.subheader}</p>}
            {project.subheader2 && <p className={styles.subheader2}>{project.subheader2}</p>}
          </>
        ) : (
          <>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.tags}>
              {project.tags.map(t => (
                <span
                  key={t}
                  className={styles.tag}
                  style={{ borderColor: project.accentMid, color: project.accent, background: project.accentLight }}
                >
                  {t}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </article>
  )

  return project.href
    ? <Link to={project.href} style={{ display: 'contents' }}>{cardInner}</Link>
    : cardInner
}
