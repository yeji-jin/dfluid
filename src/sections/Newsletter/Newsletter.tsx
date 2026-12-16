import { fallback, newsletter } from '@/src/sections/Newsletter/data'
import { useBackgroundImage } from '@/src/sections/Newsletter/hooks/useBackgroundImage'
import NewsletterForm from '@/src/sections/Newsletter/components/NewsletterForm'
import styles from '@/src/sections/Newsletter/Newsletter.module.scss'

export default function Newsletter() {
  const { photo, loading } = useBackgroundImage()
  const background = loading ? undefined : `url("${photo?.url ?? fallback}")`
  return (
    <section className={styles.newsletter} style={{ backgroundImage: background }}>
      <div className="container">
        <h2>{newsletter.title}</h2>
        <p>{newsletter.description}</p>
        <small>{newsletter.note}</small>
        <NewsletterForm />
      </div>
    </section>
  )
}
