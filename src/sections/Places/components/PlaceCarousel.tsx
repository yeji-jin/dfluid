import { useEffect, useId, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import PlaceCard from '@/src/sections/Places/components/PlaceCard'
import type { PlaceCarouselProps } from '@/src/sections/Places/type'
import styles from '@/src/sections/Places/Places.module.scss'

export default function PlaceCarousel({ places }: PlaceCarouselProps) {
  const viewportId = useId()
  const [viewportRef, carousel] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const [{ position, total }, setNavigation] = useState({ position: 1, total: 1 })

  const canSlide = total > 1
  const isFirst = position === 1
  const isLast = position === total

  useEffect(() => {
    if (!carousel) return
    const update = () => {
      setNavigation({
        position: carousel.selectedScrollSnap() + 1,
        total: carousel.scrollSnapList().length,
      })
    }
    update()
    carousel.on('select', update).on('reInit', update)
    return () => {
      carousel.off('select', update).off('reInit', update)
    }
  }, [carousel])

  return (
    <section aria-label="Places" aria-roledescription="carousel">
      <div
        id={viewportId}
        ref={viewportRef}
        role="group"
        aria-label="Place cards"
        className={styles.carousel}
      >
        <div className={styles.track}>
          {places.map((place, index) => (
            <div
              className={styles.slide}
              key={place.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${places.length}`}
            >
              <PlaceCard place={place} />
            </div>
          ))}
        </div>
      </div>
      {canSlide && (
        <div className={styles.controls}>
          <div className={styles.progress} aria-hidden="true">
            <span style={{ transform: `scaleX(${position / total})` }} />
          </div>
          <span role="status" aria-atomic="true">
            <span aria-hidden="true">
              {position} / {total}
            </span>
            <span className={styles.srOnly}>
              Carousel position {position} of {total}
            </span>
          </span>
          <button
            type="button"
            aria-label="Previous places"
            aria-controls={viewportId}
            aria-disabled={isFirst}
            onClick={() => {
              if (!isFirst) carousel?.scrollPrev()
            }}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next places"
            aria-controls={viewportId}
            aria-disabled={isLast}
            onClick={() => {
              if (!isLast) carousel?.scrollNext()
            }}
          >
            →
          </button>
        </div>
      )}
    </section>
  )
}
