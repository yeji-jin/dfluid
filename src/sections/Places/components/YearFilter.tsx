import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import * as Slider from '@radix-ui/react-slider'
import { YEARS } from '@/src/sections/Places/data'
import type { YearFilterProps } from '@/src/sections/Places/type'
import styles from '@/src/sections/Places/Places.module.scss'

const DRAG_THRESHOLD = 5

function getClickedYear(event: MouseEvent<HTMLSpanElement>) {
  const { left, width } = event.currentTarget.getBoundingClientRect()
  const fraction = Math.max(0, Math.min(1, (event.clientX - left) / width))
  return YEARS[Math.round(fraction * (YEARS.length - 1))]
}

export default function YearFilter({ value, onChange }: YearFilterProps) {
  const startX = useRef(0)
  const didDrag = useRef(false)
  const [dragPositions, setDragPositions] = useState<number[] | null>(null)
  const selectedIndexes = value.map((year) => YEARS.indexOf(year))
  const positions = dragPositions ?? selectedIndexes

  function handlePointerDown(event: PointerEvent<HTMLSpanElement>) {
    startX.current = event.clientX
    didDrag.current = false
    // Only handles use Radix dragging. Track clicks follow our range rule.
    if ((event.target as HTMLElement).closest('[role="slider"]')) {
      setDragPositions(selectedIndexes)
    } else {
      event.preventDefault()
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (!event.buttons || didDrag.current) return
    if (Math.abs(event.clientX - startX.current) < DRAG_THRESHOLD) {
      event.preventDefault()
      return
    }
    didDrag.current = true
  }

  function handleYearClick(event: MouseEvent<HTMLSpanElement>) {
    if (didDrag.current) return
    const year = getClickedYear(event)
    const [from, to] = value
    onChange(year < from ? [year, to] : [from, year])
  }

  function commit([left, right]: number[]) {
    onChange([YEARS[Math.round(left)], YEARS[Math.round(right)]])
  }

  return (
    <div className={styles.slider}>
      <Slider.Root
        className={styles.rail}
        min={0}
        max={YEARS.length - 1}
        step={dragPositions ? 0.01 : 1}
        value={positions}
        data-dragging={dragPositions !== null}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onClick={handleYearClick}
        onValueChange={dragPositions ? setDragPositions : undefined}
        onValueCommit={commit}
        onPointerUp={() => setDragPositions(null)}
        onLostPointerCapture={() => setDragPositions(null)}
      >
        <Slider.Track className={styles.line}>
          <Slider.Range />
        </Slider.Track>
        <div className={styles.marks} aria-hidden="true">
          {YEARS.map((year) => (
            <span key={year} data-active={value[0] <= year && year <= value[1]}>
              {year}
            </span>
          ))}
        </div>
        {['Start year', 'End year'].map((label, i) => (
          <Slider.Thumb
            key={label}
            className={styles.thumb}
            aria-label={label}
            aria-valuetext={String(YEARS[Math.round(positions[i])])}
          />
        ))}
      </Slider.Root>
    </div>
  )
}
