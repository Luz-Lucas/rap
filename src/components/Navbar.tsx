import styles from './Navbar.module.css'

const links = [
  { label: 'Legends', href: '#legends' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Albums', href: '#albums' },
  { label: 'Quotes', href: '#quotes' },
]

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.wordmark}>
          <span className={styles.wordmarkSerif}>2K</span>
          <span className={styles.wordmarkRule} />
          <span className={styles.wordmarkText}>Legacy</span>
        </a>

        <nav className={styles.links} aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <span className={`mono-label ${styles.meta}`}>Est. 2000</span>
      </div>
    </header>
  )
}
