import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './DewPage.module.css'

const TOC_SECTIONS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'problem',     label: 'Problem' },
  { id: 'approach',    label: 'Approach' },
  { id: 'solution',    label: 'Solution' },
  { id: 'impact',      label: 'Impact' },
  { id: 'reflections', label: 'Reflections' },
]

export default function DewPage() {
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

      {/* ── Two-column layout — full page ── */}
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

        {/* ── Right: project header + case study ── */}
        <main className={styles.main}>
          {/* Back link shown only on mobile (sidebar hidden) */}
          <Link to="/" className={styles.mobileBack}>← Back to work</Link>

          {/* Project header block */}
          <div className={styles.projectHeader}>
            {/* Cover image */}
            <img
              src="/project-images/dew-skin.png"
              alt="Dew AI Skincare Platform"
              className={styles.coverImage}
            />

            {/* Full-width project title */}
            <h1 className={styles.projectTitle}>
              Dew: Converting Skincare Products into Daily Habits Post-Purchase
            </h1>

            {/* Meta info row */}
            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Role</span>
                <span className={styles.metaValue}>Co-Founder & CPO</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Timeline</span>
                <span className={styles.metaValue}>Sep 2023 – Aug 2024</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Team</span>
                <span className={styles.metaValue}>
                  CEO <br></br>
                  CPO (me!)
                </span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Skills</span>
                <span className={styles.metaValue}>
                  Consumer <br></br> 
                  Growth <br></br>
                  Habit Formation<br></br>
                </span>
              </div>
            </div>
          </div>

          {/* ── Case study sections ── */}
          <article className={styles.content}>

            {/* Overview */}
            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.para}>
                Dew was a Harvard-backed consumer tech startup I co-founded as CPO. We built an AI-powered skincare platform designed to bridge the gap between product discovery and lasting results — turning one-time purchases into personalized daily routines users actually stick to.
              </p>
              <p className={styles.para}>
                I led all things product: from zero-to-one scoping, to user research, to shipping the core mobile experience. We raised a <strong>$10K Harvard HBS grant</strong>, onboarded beta users, and built end-to-end — from an AI routine engine to habit-reinforcing notifications and progress tracking.
              </p>
            </section>

            {/* Problem */}
            <section id="problem" className={styles.section}>
              <h2 className={styles.sectionTitle}>Problem</h2>
              <p className={styles.para}>
                The skincare industry has a significant post-purchase retention problem. Most users who buy new skincare products don't build lasting routines — products end up forgotten on bathroom shelves, and results never materialize. This creates a frustrating cycle: users blame the product, not the inconsistency, and brands lose repeat customers.
              </p>
              <p className={styles.para}>
                Through initial discovery interviews, we found a recurring pattern: users were motivated at purchase but lacked the structure, education, and accountability to follow through. The market was full of beautiful products with terrible onboarding, no routine guidance, and no mechanism to help users develop the habit.
              </p>

              <div className={styles.callout}>
                <p className={styles.calloutText}>
                  "I have 14 products. I have no idea what order to use them, or how long to wait between steps. I just gave up."
                </p>
                <p className={styles.calloutAttr}>— User interview, 26-year-old first-time skincare buyer</p>
              </div>

              <p className={styles.para}>
                The core insight: the problem wasn't product quality — it was <strong>habit infrastructure</strong>. No one was owning the post-purchase experience.
              </p>
            </section>

            {/* Approach */}
            <section id="approach" className={styles.section}>
              <h2 className={styles.sectionTitle}>Approach</h2>
              <p className={styles.para}>
                We ran a tight, research-first discovery sprint before writing a line of code.
              </p>

              <h3 className={styles.subhead}>User Research</h3>
              <p className={styles.para}>
                We conducted 40+ interviews across skincare newcomers, casual users, and enthusiasts. We wanted to understand where routines broke down — not just what products people owned. Key questions: What does your morning routine look like? What stops you from sticking to it? What would make it easier?
              </p>

              <h3 className={styles.subhead}>Habit Formation Framework</h3>
              <p className={styles.para}>
                We grounded our product thinking in BJ Fogg's Tiny Habits and James Clear's Atomic Habits. The core formula: anchor habits to existing daily behaviors (morning coffee, evening wind-down), reduce friction to near-zero, and provide immediate positive reinforcement. We mapped these principles directly to product features.
              </p>

              <h3 className={styles.subhead}>Competitive Analysis</h3>
              <p className={styles.para}>
                Skincare apps like Think Dirty and Yuka focused on ingredient scanning, not routine building. Social platforms like r/SkincareAddiction were information-dense but not personalized. No one owned the structured, personalized routine layer. That was the gap.
              </p>

              <h3 className={styles.subhead}>Prototyping & Testing</h3>
              <p className={styles.para}>
                We ran three rounds of prototype testing in Figma before building — testing onboarding flows, routine format, notification timing, and the AI recommendation UI. Each round surfaced clear wins and cuts.
              </p>
            </section>

            {/* Solution */}
            <section id="solution" className={styles.section}>
              <h2 className={styles.sectionTitle}>Solution</h2>
              <p className={styles.para}>
                We built a mobile-first AI skincare platform with four core pillars:
              </p>

              <div className={styles.featureGrid}>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>AI Routine Builder</p>
                  <p className={styles.featureDesc}>
                    Users input their skin type, goals, and owned products. Our AI generates a personalized step-by-step morning and evening routine, with ordering logic and timing guidance for each product.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Smart Nudges</p>
                  <p className={styles.featureDesc}>
                    Notifications timed to each user's existing daily anchors — not generic 8am alerts. If you wake up at 6:45, your nudge lands at 6:47. Grounded in habit-stacking research.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Progress Tracking</p>
                  <p className={styles.featureDesc}>
                    Weekly check-ins with streak tracking, skin improvement prompts, and a simple before/after log. Made results tangible and kept users motivated through the first 30 days.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Product Education</p>
                  <p className={styles.featureDesc}>
                    Each routine step surfaced a short "why this works" card — explaining ingredient function, application technique, and what to expect. Turned confused buyers into informed users.
                  </p>
                </div>
              </div>
            </section>

            {/* Impact */}
            <section id="impact" className={styles.section}>
              <h2 className={styles.sectionTitle}>Impact</h2>

              <div className={styles.metricsRow}>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>$10K</span>
                  <span className={styles.metricLabel}>Harvard HBS Grant</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>500+</span>
                  <span className={styles.metricLabel}>Beta users in 3 months</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>68%</span>
                  <span className={styles.metricLabel}>30-day routine retention</span>
                </div>
              </div>

              <p className={styles.para}>
                We secured a <strong>$10,000 grant from Harvard Business School</strong> through their startup competition, validating the market thesis and giving us runway to build and recruit beta users.
              </p>
              <p className={styles.para}>
                In our first 3 months of closed beta, we onboarded 500+ users and achieved <strong>68% 30-day routine retention</strong> — significantly above the industry benchmark of ~25% for consumer health apps. Users who completed the first week's streak had 3x higher likelihood of completing the first month.
              </p>
            </section>

            {/* Reflections */}
            <section id="reflections" className={styles.section}>
              <h2 className={styles.sectionTitle}>Reflections</h2>
              <p className={styles.para}>
                Building Dew was the most formative product experience I've had. A few things I'd carry forward:
              </p>

              <h3 className={styles.subhead}>Talk to users before you build anything</h3>
              <p className={styles.para}>
                Our 40 discovery interviews saved us months of building the wrong thing. Every feature in our MVP came directly from a pattern we heard at least 5 times. The temptation to skip discovery when you're excited is real — resist it.
              </p>

              <h3 className={styles.subhead}>Habit infrastructure is a product strategy</h3>
              <p className={styles.para}>
                Most consumer products focus entirely on the "what" — the product itself. The biggest unlock for us was realizing the real value wasn't the AI recommendations, it was the daily ritual we built around them. Any consumer product that needs behavior change has to own the habit layer.
              </p>

              <h3 className={styles.subhead}>Distribution is the hardest part of 0→1</h3>
              <p className={styles.para}>
                We had strong retention among users we onboarded, but acquisition was hard. We learned that for a consumer app without a built-in network effect, you need a very deliberate distribution wedge — and we defined ours too late. I'd prioritize that thinking from day one.
              </p>
            </section>

          </article>
        </main>
      </div>

      <Footer />
    </div>
  )
}
