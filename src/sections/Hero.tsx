import { artists } from '../data/artists'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <span className={styles.watermark} aria-hidden="true">
        2K
      </span>

      <div className={`container ${styles.inner}`}>
        <div className={styles.meta}>
          <span className="mono-label">Vol. I — The Golden Transition</span>
          <span className={`mono-label ${styles.metaRight}`}>Archive / 1996 — 2009</span>
        </div>

        <div className={styles.titleBlock}>
          <p className={`mono-label ${styles.eyebrow}`}>An Editorial Retrospective</p>
          <h1 className={styles.title}>
            <span className={styles.titleLine}>
              <span className={styles.outline}>2000s</span> Rap
            </span>
            <span className={styles.titleSerif}>
              Legacy<span className={styles.dot}>.</span>
            </span>
          </h1>

          <p className={styles.lede}>
            How two fallen prophets and one outsider carried rap out of the ashes of the
            nineties — and into total cultural dominance.
          </p>
        </div>

        <div className={styles.bottom}>
          <div className={styles.roster}>
            {artists.map((artist) => (
              <a key={artist.id} href="#legends" className={styles.rosterItem}>
                <span className={styles.rosterIndex}>{artist.index}</span>
                <span className={styles.rosterName}>{artist.name}</span>
                <span className={`mono-label ${styles.rosterCoast}`}>{artist.coast}</span>
              </a>
            ))}
          </div>

          <a href="#legends" className={styles.scrollCue} aria-label="Scroll to content">
            <span className={`mono-label ${styles.scrollText}`}>Scroll</span>
            <span className={styles.scrollLine} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
