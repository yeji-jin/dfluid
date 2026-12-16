import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { ProfileModalProps } from '@/src/sections/Profiles/type'
import styles from '@/src/sections/Profiles/Profiles.module.scss'

export default function ProfileModal({ profile, onClose }: ProfileModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const reduceMotion = useReducedMotion()

  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <motion.dialog
      ref={ref}
      className={styles.modal}
      aria-labelledby="profile-title"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.content}>
        <button type="button" aria-label="Close profile" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3 3L15 15M15 3L3 15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <img src={profile.image} width="108" height="108" alt={profile.alt} />
        <h2 id="profile-title">{profile.title}</h2>
        <p>{profile.detail}</p>
      </div>
    </motion.dialog>
  )
}
