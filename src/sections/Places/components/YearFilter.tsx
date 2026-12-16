import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import * as Slider from '@radix-ui/react-slider'
import { YEARS } from '@/src/sections/Places/data'
import type { YearFilterProps } from '@/src/sections/Places/type'
import styles from '@/src/sections/Places/Places.module.scss'

const DRAG_THRESHOLD = 5

export default function YearFilter({ value, onChange }: YearFilterProps) {
  const trackRef = useRef<HTMLSpanElement>(null)
  const startX = useRef(0)
  const didDrag = useRef(false)
  const [dragPositions, setDragPositions] = useState<number[] | null>(null)
  const selectedIndexes = value.map((year) => YEARS.indexOf(year))
  const positions = dragPositions ?? selectedIndexes

  function getNearestYear(clientX: number) {
    const { left, width } = trackRef.current!.getBoundingClientRect()
    const fraction = Math.max(0, Math.min(1, (clientX - left) / width))
    return YEARS[Math.round(fraction * (YEARS.length - 1))]
  }

  function handlePointerDown(event: PointerEvent<HTMLSpanElement>) {
    startX.current = event.clientX
    didDrag.current = false
    // 핸들 드래그는 Radix에 맡기고, 트랙 클릭은 연도 범위 선택 규칙에 따라 직접 처리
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
    const year = getNearestYear(event.clientX)
    const [from, to] = value
    onChange(year < from ? [year, to] : [from, year])
  }

  function handleThumbRelease(event: PointerEvent<HTMLSpanElement>, index: number) {
    if (!didDrag.current && Math.abs(event.clientX - startX.current) < DRAG_THRESHOLD) return
    didDrag.current = true
    const year = getNearestYear(event.clientX)
    const other = value[index === 0 ? 1 : 0]
    onChange(year < other ? [year, other] : [other, year])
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
        onValueCommit={
          dragPositions ? undefined : ([start, end]) => onChange([YEARS[start], YEARS[end]])
        }
        onPointerUp={() => setDragPositions(null)}
        onLostPointerCapture={() => setDragPositions(null)}
      >
        <Slider.Track ref={trackRef} className={styles.line}>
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
            onPointerUp={(event) => handleThumbRelease(event, i)}
            className={styles.thumb}
            aria-label={label}
            aria-valuetext={String(YEARS[Math.round(positions[i])])}
          />
        ))}
      </Slider.Root>
    </div>
  )
}
