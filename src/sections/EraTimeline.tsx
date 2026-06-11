import SectionHeader from '../components/SectionHeader'
import TimelineItem from '../components/TimelineItem'
import { timeline } from '../data/timeline'
import { useReveal } from '../hooks/useReveal'
import styles from './EraTimeline.module.css'

export default function EraTimeline() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="timeline" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          index="02"
          title="The Era"
          note="From the deaths that closed the nineties to the decade they quietly authored."
        />

        <div className={styles.list}>
          {timeline.map((event, i) => (
            <TimelineItem key={event.year + event.title} event={event} delayMs={i * 70} />
          ))}
        </div>
      </div>
    </section>
  )
}
