import { AnimatePresence } from 'motion/react'
import ProfileModal from '@/src/sections/Profiles/components/ProfileModal'
import { useState } from 'react'
import { shuffle } from '@/src/utils/shuffle'
import { profileData } from '@/src/sections/Profiles/data'
import type { Profile } from '@/src/sections/Profiles/type'
import styles from '@/src/sections/Profiles/Profiles.module.scss'

export default function Profiles() {
  const [selected, setSelected] = useState<Profile | null>(null)
  const [profiles] = useState(() => shuffle(profileData))

  return (
    <section className="container">
      <h1 className="sectionHeading">
        Snap photos and share like
        <br /> never before
      </h1>
      <div className={styles.profiles}>
        {profiles.map((profile) => (
          <article key={profile.title}>
            <img src={profile.image} width="108" height="108" alt={profile.alt} />
            <h2>{profile.title}</h2>
            <p>{profile.text}</p>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Learn more about ${profile.title}`}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true })
                setSelected(profile)
              }}
            >
              LEARN MORE
            </button>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {selected && <ProfileModal profile={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
