import styles from './SectionHeader.module.css'

interface SectionHeaderProps {
  index: string
  title: string
  note?: string
}

export default function SectionHeader({ index, title, note }: SectionHeaderProps) {
  return (
    <header className={styles.header} data-reveal>
      <span className={styles.index}>{index}</span>
      <h2 className={styles.title}>{title}</h2>
      {note && <p className={styles.note}>{note}</p>}
    </header>
  )
}
