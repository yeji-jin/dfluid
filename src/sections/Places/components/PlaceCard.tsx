import type { PlaceCardProps } from '@/src/sections/Places/type'
import styles from '@/src/sections/Places/components/PlaceCard.module.scss'

export default function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h3>{place.title}</h3>
        <span>{place.year}</span>
      </header>
      <div className={styles.image}>
        <img draggable={false} src={place.image} alt={place.alt} loading="lazy" />
      </div>
      <p className={styles.description}>{place.text}</p>
    </article>
  )
}
