import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './CopilotPage.module.css'

const TOC_SECTIONS = [
  { id: 'overview', label: 'Overview' },
]

export default function CopilotPage() {
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => { window.scrollTo(0, 0) }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    TOC_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-15% 0px -70% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={styles.page}>

      <div className={`${styles.layout} page-container`}>

        {/* ── Left: back + sticky TOC ── */}
        <aside className={styles.sidebar}>
          <Link to="/" className={styles.back}>← BACK</Link>

          <div className={styles.tocWrap}>
            <p className={styles.tocHeading}>Contents</p>
            <nav className={styles.tocNav}>
              {TOC_SECTIONS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`${styles.tocItem} ${activeSection === id ? styles.tocActive : ''}`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* ── Right: project header + content ── */}
        <main className={styles.main}>
          {/* Back link shown only on mobile */}
          <Link to="/" className={styles.mobileBack}>← Back to work</Link>

          {/* Project header block */}
          <div className={styles.projectHeader}>
            <img
              src="/project-images/coco-mockup.png"
              alt="Containment Copilot"
              className={styles.coverImage}
            />

            <h1 className={styles.projectTitle}>
              Containment Copilot: Redefining How Developers Ship Code Safely to Windows OS with AI
            </h1>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Role</span>
                <span className={styles.metaValue}>Product Manager</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Timeline</span>
                <span className={styles.metaValue}>2024 – Present</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Team</span>
                <span className={styles.metaValue}>Microsoft Windows</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Skills</span>
                <span className={styles.metaValue}>
                  LLM Products<br />
                  Developer Experience<br />
                  Growth
                </span>
              </div>
            </div>
          </div>

          {/* ── Content ── */}
          <article className={styles.content}>

            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.para}>
                I built and launched Containment Copilot, a 0→1 AI-powered developer tool that helps Windows engineers safely integrate and ship code at scale. It combines LLM-based generation with rule-based verification to automatically identify and contain changes before they’re merged, enabling reliable, cloud-controlled feature rollouts across the Windows OS.
              </p>
              <p className={styles.para}>
                I led the product end-to-end from defining the problem and shaping the solution to driving adoption across the organization. This included working closely with engineering to design the core system, integrating the experience directly into developer workflows, and iterating based on real usage. Containment Copilot scaled to 4,700+ monthly active users (~95% of Windows developers), reducing containment issues by 30%, increasing generation speed by 60%, and cutting resolution time by 75%.
              </p>
            </section>

            <section className={styles.section}>
              <div className={styles.confidential}>
                <p className={styles.confidentialIcon}>🔒</p>
                <p className={styles.confidentialText}>
                  The rest of this project is under NDA but happy to chat more about it directly!
                </p>
                <a href="mailto:mhlee304@gmail.com" className={styles.confidentialCta}>
                  Get in touch
                </a>
              </div>
            </section>

          </article>
        </main>
      </div>

      <Footer />
    </div>
  )
}
