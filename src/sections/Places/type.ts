import type { Ref } from 'react'
import type { continents, YEARS } from '@/src/sections/Places/data'

export type Year = (typeof YEARS)[number]
export type YearRange = [Year, Year]
export type Filter = (typeof continents)[number]

export type Place = {
  id: string
  alt: string
  title: string
  continent: Exclude<Filter, 'All'>
  year: number
  image: string
  text: string
}

export type ContinentFilterProps = {
  allButtonRef: Ref<HTMLButtonElement>
  value: Filter
  onChange: (continent: Filter) => void
}

export type YearFilterProps = {
  value: YearRange
  onChange: (range: YearRange) => void
}

export type PlaceCardProps = {
  place: Place
}

export type PlaceCarouselProps = {
  places: Place[]
}
