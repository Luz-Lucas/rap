import SectionHeader from '../components/SectionHeader'
import ArtistCard from '../components/ArtistCard'
import { artists } from '../data/artists'
import { useReveal } from '../hooks/useReveal'
import styles from './Legends.module.css'

export default function Legends() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="legends" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          index="01"
          title="Legends"
          note="Three voices. Two coasts and an outsider. One decade that never let go of them."
        />

        <div className={styles.grid}>
          {artists.map((artist, i) => (
            <div key={artist.id} className={styles.cell}>
              <ArtistCard artist={artist} delayMs={i * 110} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
