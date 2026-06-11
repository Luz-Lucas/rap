import SectionHeader from '../components/SectionHeader'
import AlbumCard from '../components/AlbumCard'
import { albums } from '../data/albums'
import { useReveal } from '../hooks/useReveal'
import styles from './Albums.module.css'

export default function Albums() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="albums" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          index="03"
          title="The Records"
          note="Six albums that drew the borders of the decade — four of them certified Diamond."
        />

        <div className={styles.grid}>
          {albums.map((album, i) => (
            <AlbumCard key={album.id} album={album} delayMs={(i % 3) * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
