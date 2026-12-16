import { useState } from 'react'
import { initialRange, places } from '@/src/sections/Places/data'
import type { Filter } from '@/src/sections/Places/type'

const placesByYear = [...places].sort((a, b) => a.year - b.year)

export function usePlaceFilter() {
  const [continent, setContinent] = useState<Filter>('All')
  const [range, setRange] = useState(initialRange)
  const [start, end] = range
  const results = placesByYear.filter(
    (place) =>
      (continent === 'All' || continent === place.continent) &&
      start <= place.year &&
      place.year <= end,
  )
  function resetFilters() {
    setContinent('All')
    setRange(initialRange)
  }
  return { continent, setContinent, range, setRange, results, resetFilters }
}
