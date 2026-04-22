import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './XaptumPage.module.css'

const TOC_SECTIONS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'problem',     label: 'Problem' },
  { id: 'approach',    label: 'Approach' },
  { id: 'solution',    label: 'Solution' },
  { id: 'impact',      label: 'Impact' },
  { id: 'reflections', label: 'Reflections' },
]

export default function XaptumPage() {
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

        {/* ── Right: project header + case study ── */}
        <main className={styles.main}>
          {/* Back link shown only on mobile */}
          <Link to="/" className={styles.mobileBack}>← Back to work</Link>

          {/* Project header block */}
          <div className={styles.projectHeader}>
            <img
              src="/project-images/xaptum.png"
              alt="Xaptum HVAC IoT Demo"
              className={styles.coverImage}
            />

            <h1 className={styles.projectTitle}>
              Xaptum HVAC Demo: Turning an IoT Platform into a Real World Sales Tool
            </h1>

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Role</span>
                <span className={styles.metaValue}>Software Engineer Intern</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Timeline</span>
                <span className={styles.metaValue}>May – Dec 2020</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Team</span>
                <span className={styles.metaValue}>Software Engineer (me!)</span>
              </div>
              <div className={styles.metaDivider} />
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Skills</span>
                <span className={styles.metaValue}>
                  IoT · Full Stack<br />
                  Edge Computing<br />
                  IPv6 Networking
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
                Xaptum builds edge networking infrastructure for securely connecting IoT devices at scale over IPv6. The platform was genuinely impressive under the hood, but it was hard to show. As a Software Engineer Intern, my job was to change that by building a real working demo that sales teams could actually put in front of customers.
              </p>
              <p className={styles.para}>
                I picked HVAC as the use case because everyone understands thermostats and air handlers. Over seven months I went from a blank slate to a fully functioning IoT demo with physical devices running through Xaptum's networking stack, live sensor data, and real remote control. The demo went on to be used in <strong>over 300 customer and partner conversations</strong>.
              </p>
            </section>

            {/* Problem */}
            <section id="problem" className={styles.section}>
              <h2 className={styles.sectionTitle}>Problem</h2>
              <p className={styles.para}>
                The engineering behind Xaptum's platform was solid, but the sales motion had a real problem. Explaining what the platform does in the abstract is one thing. Getting a prospect to actually get it, and trust it, is a lot harder. Sales conversations kept stalling because customers couldn't picture how it worked in a real scenario.
              </p>
              <p className={styles.para}>
                The existing demos didn't help. Everything was emulated. No physical devices, no live data, nothing you could point to and say "that's actually happening right now." For a company whose whole pitch was about connecting real physical things over a secure network, that was a credibility problem.
              </p>

              <div className={styles.callout}>
                <p className={styles.calloutText}>
                  "We can explain what the platform does, but it's hard to show it. Customers want to see something real."
                </p>
                <p className={styles.calloutAttr}>Internal feedback going into the project</p>
              </div>

              <p className={styles.para}>
                The gap between what Xaptum could do technically and what customers could understand was directly slowing down sales. The fix wasn't better marketing copy. It was <strong>showing the platform working on something tangible</strong>.
              </p>
            </section>

            {/* Approach */}
            <section id="approach" className={styles.section}>
              <h2 className={styles.sectionTitle}>Approach</h2>
              <p className={styles.para}>
                I tried to think about this as a product problem, not just an engineering one. The question wasn't "what can I build?" It was "what does someone need to see to actually trust this platform?"
              </p>

              <h3 className={styles.subhead}>Picking the right use case</h3>
              <p className={styles.para}>
                I looked at a few options: smart lighting, industrial sensors, building access control. I landed on HVAC because it's one of those things everyone already understands. Every office has one. You can picture how it works without any explanation. If I could show a thermostat and air handler being controlled in real time through Xaptum's network, the value proposition basically explained itself.
              </p>

              <h3 className={styles.subhead}>Actually learning the platform</h3>
              <p className={styles.para}>
                Before writing any demo code, I spent real time understanding how Xaptum's networking stack worked. How devices registered, how traffic moved over IPv6, how secure tunnels were maintained at the edge. I needed to understand it well enough to build on top of it accurately, not just wire things together and hope it looked convincing.
              </p>

              <h3 className={styles.subhead}>Building for sales reps, not engineers</h3>
              <p className={styles.para}>
                The people giving demos weren't engineers. I had to make sure the interface and flow were clear enough that a sales rep could run it confidently without me in the room. That meant thinking a lot about labeling, visual feedback, and what questions a prospect might ask mid-demo.
              </p>

              <h3 className={styles.subhead}>Testing it with real people</h3>
              <p className={styles.para}>
                I ran internal sessions with both engineers and sales reps before calling it done. Engineers poked at the technical edge cases. Sales reps told me what confused them or what they'd stumble explaining. I kept iterating until both groups felt good about it.
              </p>
            </section>

            {/* Solution */}
            <section id="solution" className={styles.section}>
              <h2 className={styles.sectionTitle}>Solution</h2>
              <p className={styles.para}>
                I built a working HVAC IoT demo running on Xaptum's actual production network. Real devices, real data, real control. Nothing faked.
              </p>

              <div className={styles.featureGrid}>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Physical device integration</p>
                  <p className={styles.featureDesc}>
                    Actual HVAC components (temperature sensors and actuators) connected through Xaptum's IPv6 edge network. Every device registered and communicated through the real platform stack.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Live monitoring dashboard</p>
                  <p className={styles.featureDesc}>
                    A dashboard showing sensor readings streaming live from the connected devices. Temperature, state, status updated in real time so customers could see exactly what the platform was seeing.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Remote control</p>
                  <p className={styles.featureDesc}>
                    Commands sent through Xaptum's network to the physical HVAC system in real time. Customers could flip a switch and watch the device respond. Two way connectivity made visible.
                  </p>
                </div>
                <div className={styles.featureCard}>
                  <p className={styles.featureName}>Presentation layer for sales</p>
                  <p className={styles.featureDesc}>
                    The UI and demo flow were built specifically for non-technical audiences. Clear labels, obvious visual feedback, and a logical sequence that walked someone from "here's the device" to "here's why this matters" without needing a technical translator.
                  </p>
                </div>
              </div>
            </section>

            {/* Impact */}
            <section id="impact" className={styles.section}>
              <h2 className={styles.sectionTitle}>Impact</h2>

              <div className={styles.metricsRow}>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>300+</span>
                  <span className={styles.metricLabel}>Customer and partner demos</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>1st</span>
                  <span className={styles.metricLabel}>Real world IoT demo at Xaptum</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>Primary</span>
                  <span className={styles.metricLabel}>Demo asset for the sales team</span>
                </div>
              </div>

              <p className={styles.para}>
                The demo became the main asset the sales team used in customer and partner conversations. Before it existed, they were describing the platform in the abstract. After, they could just show it running on real hardware.
              </p>
              <p className={styles.para}>
                It got used in <strong>over 300 customer and partner interactions</strong>. For a company trying to build enterprise credibility, having something physical and live to put in front of a prospect made a real difference. The technical story was always there. This gave people something to believe it.
              </p>
              <p className={styles.para}>
                It also changed how the company thought about demos going forward. The HVAC build set a new bar: real infrastructure, not emulation. That became the default expectation for future demos.
              </p>
            </section>

            {/* Reflections */}
            <section id="reflections" className={styles.section}>
              <h2 className={styles.sectionTitle}>Reflections</h2>
              <p className={styles.para}>
                This internship was the first time I really saw how engineering work connects to something happening in the business. A few things stuck with me:
              </p>

              <h3 className={styles.subhead}>Figure out who you're building for before you build anything</h3>
              <p className={styles.para}>
                The most important call I made on this project wasn't technical. It was choosing HVAC as the use case. That decision was purely about who needed to understand it. Great engineering for the wrong audience doesn't land. I think about that a lot now whenever I start scoping something.
              </p>

              <h3 className={styles.subhead}>Don't fake the hard parts</h3>
              <p className={styles.para}>
                There's always a temptation in demo work to simulate the tricky bits. I built on actual Xaptum infrastructure with actual devices instead, even when it would have been faster not to. That's what made it credible. People can tell the difference between something real and something that just looks real.
              </p>

              <h3 className={styles.subhead}>Ownership matters more than title</h3>
              <p className={styles.para}>
                Going in I wasn't sure an intern project could actually move the needle on anything. Watching the sales team use this thing in hundreds of conversations changed my perspective on that. What determines impact is how much you own the outcome, not what your title says.
              </p>
            </section>

          </article>
        </main>
      </div>

      <Footer />
    </div>
  )
}
