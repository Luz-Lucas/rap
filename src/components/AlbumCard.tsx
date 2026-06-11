import type { CSSProperties } from 'react'
import type { Album } from '../data/types'
import styles from './AlbumCard.module.css'

interface AlbumCardProps {
  album: Album
  delayMs?: number
}

export default function AlbumCard({ album, delayMs = 0 }: AlbumCardProps) {
  return (
    <article
      className={`${styles.card} ${album.featured ? styles.featured : ''}`}
      data-reveal
      style={{ '--tone': album.tone, '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      <div className={styles.inner}>
        <div className={styles.cover}>
          <span className={styles.coverIndex} aria-hidden="true">
            {album.index}
          </span>
          <span className={styles.ring} aria-hidden="true" />
          <span className={`mono-label ${styles.label}`}>{album.label}</span>
        </div>

        <div className={styles.body}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{album.title}</h3>
            <span className={styles.year}>{album.year}</span>
          </div>
          <p className={`mono-label ${styles.artist}`}>{album.artist}</p>

          <div className={styles.footer}>
            <span className={styles.certification}>{album.certification}</span>
            <p className={styles.fact}>{album.fact}</p>
          </div>
        </div>
      </div>
    </article>
  )
}
