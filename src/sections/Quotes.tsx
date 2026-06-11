import QuoteBlock from '../components/QuoteBlock'
import { quotes } from '../data/quotes'
import { useReveal } from '../hooks/useReveal'
import styles from './Quotes.module.css'

export default function Quotes() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="quotes" className={styles.section} ref={ref}>
      <div className="container">
        <p className={`mono-label ${styles.label}`} data-reveal>
          04 — In Their Words
        </p>

        <div className={styles.list}>
          {quotes.map((quote, i) => (
            <QuoteBlock
              key={quote.author}
              quote={quote}
              align={i % 2 === 0 ? 'left' : 'right'}
              delayMs={80}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
