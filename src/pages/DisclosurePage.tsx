import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './DisclosurePage.module.css'

const TOC_SECTIONS = [
  { id: 'overview', label: 'Overview' },
]

export default function DisclosurePage() {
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
              src="/project-images/disclosure scanning.png"
              alt="Disclosure Scanning"
              className={styles.coverImage}
            />

            <h1 className={styles.projectTitle}>
              Disclosure Scanning: Preventing Code Leaks for High-Impact Windows Launches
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
                  Security<br />
                  Go-To-Market<br />
                  Release Management
                </span>
              </div>
            </div>
          </div>

          <article className={styles.content}>

            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.para}>
                When Windows ships a major feature, the timing of that announcement matters. A leak — even a small one — can undermine months of coordinated marketing effort and damage the trust of partners and press. I built Disclosure Scanning to solve exactly that problem: an automated pull request scanning system that detects and blocks sensitive code from merging into the Windows OS before a feature is ready to be announced publicly.
              </p>
              <p className={styles.para}>
                The system runs on every PR, flagging changes that reference unreleased features and preventing them from landing until the disclosure window is open. It gave Windows leadership a reliable, scalable way to manage coordinated releases without relying on manual review or hoping engineers remembered the rules.
              </p>
              <p className={styles.para}>
                To date, Disclosure Scanning has supported <strong>25+ high-impact Windows feature launches</strong> — including Narrator, Click To Do, and Copilot Composer — with <strong>zero known leaks</strong>. I worked closely with Windows VPs and Directors, GTM leadership, and engineering teams across the org to define requirements, drive adoption, and keep it running smoothly across each release cycle.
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
