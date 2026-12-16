import { useRef } from 'react'
import ContinentFilter from '@/src/sections/Places/components/ContinentFilter'
import YearFilter from '@/src/sections/Places/components/YearFilter'
import PlaceCarousel from '@/src/sections/Places/components/PlaceCarousel'
import { usePlaceFilter } from '@/src/sections/Places/hooks/usePlaceFilter'
import styles from '@/src/sections/Places/Places.module.scss'

export default function Places() {
  const { continent, setContinent, range, setRange, results, resetFilters } = usePlaceFilter()
  const allButtonRef = useRef<HTMLButtonElement>(null)
  const yearLabel = range[0] === range[1] ? String(range[0]) : range.join('-')

  return (
    <section id="places" className={`container ${styles.places}`}>
      <div className={styles.intro}>
        <h2 className="sectionHeading">Duis tincidunt ut ligula vitae mollis.</h2>
        <div className={styles.filters}>
          <ContinentFilter allButtonRef={allButtonRef} value={continent} onChange={setContinent} />
          <YearFilter value={range} onChange={setRange} />
        </div>
        <div role="status" className={styles.srOnly}>
          {continent === 'All' ? 'All continents' : continent}, {yearLabel}, {results.length}{' '}
          {results.length === 1 ? 'place' : 'places'} found
        </div>
      </div>
      {results.length ? (
        <PlaceCarousel key={`${continent}-${range.join('-')}`} places={results} />
      ) : (
        <div className={styles.empty}>
          <h3>No places found</h3>
          <p>
            {continent === 'All' ? 'All continents' : continent} · {yearLabel}
          </p>
          <button
            type="button"
            onClick={() => {
              resetFilters()
              allButtonRef.current?.focus()
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
