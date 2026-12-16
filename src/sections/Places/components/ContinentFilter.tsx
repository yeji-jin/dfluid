import { motion } from 'motion/react'
import { continents } from '@/src/sections/Places/data'
import type { ContinentFilterProps } from '@/src/sections/Places/type'
import styles from '@/src/sections/Places/Places.module.scss'

export default function ContinentFilter({ value, onChange, allButtonRef }: ContinentFilterProps) {
  return (
    <div className={styles.tabs} role="group" aria-label="Continent">
      {continents.map((name) => (
        <button
          key={name}
          ref={name === 'All' ? allButtonRef : undefined}
          type="button"
          aria-pressed={name === value}
          onClick={() => onChange(name)}
        >
          {name === value && <motion.span layoutId="selection" transition={{ duration: 0.2 }} />}
          {name}
        </button>
      ))}
    </div>
  )
}
