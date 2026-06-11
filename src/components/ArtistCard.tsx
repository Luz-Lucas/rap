import type { CSSProperties } from 'react'
import type { Artist } from '../data/types'
import styles from './ArtistCard.module.css'

interface ArtistCardProps {
  artist: Artist
  delayMs?: number
}

export default function ArtistCard({ artist, delayMs = 0 }: ArtistCardProps) {
  return (
    <article
      className={styles.card}
      data-reveal
      style={{ '--tone': artist.tone, '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      <div className={styles.portrait}>
        <span className={styles.monogram} aria-hidden="true">
          {artist.monogram}
        </span>
        <span className={`mono-label ${styles.serial}`}>No. {artist.index}</span>
        <span className={`mono-label ${styles.coast}`}>{artist.coast}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{artist.name}</h3>
          <span className={styles.years}>{artist.years}</span>
        </div>
        <p className={styles.alias}>{artist.alias}</p>
        <p className={styles.bio}>{artist.bio}</p>
        <p className={styles.mark}>{artist.mark}</p>
      </div>
    </article>
  )
}
