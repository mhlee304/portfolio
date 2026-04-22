import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './FARPage.module.css'

const TOC_SECTIONS = [
  { id: 'overview', label: 'Overview' },
]

export default function FARPage() {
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
              src="/project-images/feature acceptance review.png"
              alt="Feature Acceptance Review"
              className={styles.coverImage}
            />

            <h1 className={styles.projectTitle}>
              Feature Acceptance Review: Streamlining Large-Scale Engineering Alignment for Windows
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
                  Enterprise Systems<br />
                  AI Agents<br />
                  Cross-Functional
                </span>
              </div>
            </div>
          </div>

          <article className={styles.content}>

            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.para}>
                I led the revamp of Feature Acceptance Review (FAR), a core intake and validation platform used by <strong>5,000+ Windows developers</strong> to review and approve over 2,000 features annually before launch. The system was critical to ensuring product quality and compliance, but had become slow, fragmented, and difficult for teams to navigate.
              </p>
              <p className={styles.para}>
                I redesigned the experience end-to-end, simplifying the intake process, migrating data, and integrating the UI and backend logic into Azure DevOps to better align with developer workflows. I also built and integrated an AI agent to automate intake by transforming unstructured inputs into structured, review-ready data. These changes reduced required inputs by <strong>83%</strong>, led to <strong>95% faster submissions</strong> and <strong>70% faster approvals</strong>, and increased user satisfaction by <strong>85%</strong>, while enabling more efficient collaboration across Engineering, Marketing, and Compliance.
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
