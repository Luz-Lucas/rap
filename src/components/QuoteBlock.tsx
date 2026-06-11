import type { CSSProperties } from 'react'
import type { Quote } from '../data/types'
import styles from './QuoteBlock.module.css'

interface QuoteBlockProps {
  quote: Quote
  align?: 'left' | 'right'
  delayMs?: number
}

export default function QuoteBlock({ quote, align = 'left', delayMs = 0 }: QuoteBlockProps) {
  return (
    <blockquote
      className={`${styles.block} ${align === 'right' ? styles.right : ''}`}
      data-reveal
      style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      <span className={styles.glyph} aria-hidden="true">
        “
      </span>
      <p className={styles.text}>{quote.text}</p>
      <footer className={styles.footer}>
        <span className={styles.author}>{quote.author}</span>
        <span className={styles.source}>{quote.source}</span>
      </footer>
    </blockquote>
  )
}
