import { useReveal } from '../hooks/useReveal'
import styles from './Footer.module.css'

const links = [
  { label: 'Legends', href: '#legends' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Albums', href: '#albums' },
  { label: 'Quotes', href: '#quotes' },
]

export default function Footer() {
  const ref = useReveal<HTMLElement>()

  return (
    <footer className={styles.footer} ref={ref}>
      <div className="container">
        <p className={styles.epitaph} data-reveal>
          The culture remembers<span className={styles.dot}>.</span>
        </p>

        <div className={styles.grid} data-reveal>
          <div className={styles.brand}>
            <span className={styles.wordmark}>2K — Legacy</span>
            <p className={styles.tagline}>
              An editorial retrospective on the voices that built the 2000s.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            {links.map((link) => (
              <a key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.meta}>
            <span className="mono-label">California — New York — Detroit</span>
            <span className="mono-label">1996 — 2009</span>
          </div>
        </div>

        <div className={styles.legal} data-reveal>
          <span>© 2026 — A design tribute. No affiliation with the artists or their estates.</span>
          <span className={styles.type}>Set in Archivo & Bodoni Moda</span>
        </div>
      </div>
    </footer>
  )
}
