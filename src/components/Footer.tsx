import { personal } from '../data/content'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} page-container`}>
        <div className={styles.bottom}>
          <span>MATTHEW LEE © 2026</span>
          <div className={styles.links}>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>LINKEDIN</a>
            <a href={`mailto:${personal.email}`} className={styles.link}>EMAIL</a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className={styles.link}>GITHUB</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
