import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './QuickInkPage.module.css'

const TOC_SECTIONS = [
  { id: 'overview', label: 'Overview' },
]

export default function QuickInkPage() {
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
          <Link to="/" className={styles.mobileBack}>← Back to work</Link>

          <div className={styles.projectHeader}>
            <img
              src="/project-images/quick ink.png"
              alt="Quick Ink"
              className={styles.coverImage}
            />

            <h1 className={styles.projectTitle}>
              Quick Ink: Designing Seamless Pen-to-Screen Interactions on Surface Pen
            </h1>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Role</span>
                <span className={styles.metaValue}>PM Intern</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Timeline</span>
                <span className={styles.metaValue}>Summer 2023</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Team</span>
                <span className={styles.metaValue}>Windows Growth</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Skills</span>
                <span className={styles.metaValue}>
                  UX<br />
                  Growth<br />
                  Experimentation
                </span>
              </div>
            </div>
          </div>

          <article className={styles.content}>

            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.para}>
                I spent the summer on the Windows Growth team as a PM intern, focused on running experiments to drive growth across Windows metrics. My project centered on the Surface Pen and a pretty specific question: what would it take to make writing on screen feel as natural and immediate as writing on paper?
              </p>
              <p className={styles.para}>
                I started by defining what users actually needed and what the technical constraints were, then worked with the team to build a prototype. From there it was a lot of user testing, going through feedback, and pulling out the patterns that mattered. That process involved close collaboration with PMs, Data Scientists, UX Designers, and Software Engineers across the team.
              </p>
              <p className={styles.para}>
                The work paid off. The feature shipped to Windows production, drove a <strong>15% increase in user engagement</strong>, and <strong>75% of users said they preferred it over competitors</strong>. For a summer internship project, getting something into production and seeing those numbers was a great outcome.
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
