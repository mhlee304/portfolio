import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import AboutPage from './pages/AboutPage'
import DewPage from './pages/DewPage'
import XaptumPage from './pages/XaptumPage'
import CopilotPage from './pages/CopilotPage'
import FARPage from './pages/FARPage'
import DisclosurePage from './pages/DisclosurePage'
import QuickInkPage from './pages/QuickInkPage'
import { workProjects } from './data/content'
import { useRevealGroup } from './hooks/useReveal'
import styles from './App.module.css'

function HomePage() {
  const workGridRef = useRevealGroup(0.05)

  return (
    <main>
      <Hero />

      <section id="work" className={styles.section}>
        <div className={`${styles.sectionInner} page-container`}>
          <h2 className={styles.workHeading}>Professional Work</h2>
          <div
            className={styles.grid}
            ref={workGridRef as React.RefObject<HTMLDivElement>}
          >
            {workProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default function App() {
  return (
    <div className={styles.app}>
      <Cursor />
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects/dew" element={<DewPage />} />
        <Route path="/projects/xaptum" element={<XaptumPage />} />
        <Route path="/projects/copilot" element={<CopilotPage />} />
        <Route path="/projects/far" element={<FARPage />} />
        <Route path="/projects/disclosure" element={<DisclosurePage />} />
        <Route path="/projects/quickink" element={<QuickInkPage />} />
      </Routes>
    </div>
  )
}
