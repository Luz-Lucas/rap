import type { CSSProperties } from 'react'
import type { TimelineEvent } from '../data/types'
import styles from './TimelineItem.module.css'

interface TimelineItemProps {
  event: TimelineEvent
  delayMs?: number
}

export default function TimelineItem({ event, delayMs = 0 }: TimelineItemProps) {
  return (
    <div
      className={styles.row}
      data-reveal
      style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      <span className={styles.year} aria-hidden="true">
        {event.year}
      </span>
      <div className={styles.content}>
        <div className={styles.head}>
          <h3 className={styles.title}>
            <span className="visually-hidden">{event.year} — </span>
            {event.title}
          </h3>
          <span className={`mono-label ${styles.tag}`}>{event.tag}</span>
        </div>
        <p className={styles.description}>{event.description}</p>
      </div>
    </div>
  )
}
