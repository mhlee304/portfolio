import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { personal } from '../data/content'
import styles from './Nav.module.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Work link: scroll on home, navigate + scroll on other pages
  const handleWork = (e: React.MouseEvent) => {
    e.preventDefault()
    if (location.pathname === '/') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    }
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.inner} page-container`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoName}>{personal.name}</span>
        </Link>
        <ul className={styles.links}>
          <li>
            <a href="#work" onClick={handleWork} className={styles.navLink}>
              Work
            </a>
          </li>
          <li>
            <Link
              to="/about"
              className={`${styles.navLink} ${location.pathname === '/about' ? styles.active : ''}`}
            >
              About
            </Link>
          </li>
          <li>
            <a
              href="/matthew-lee-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navLink}
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
