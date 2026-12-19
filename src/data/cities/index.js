import { amalfi } from './amalfi'
import { bologna } from './bologna'
import { florence } from './florence'
import { milan } from './milan'
import { naples } from './naples'
import { pisa } from './pisa'
import { rome } from './rome'
import { turin } from './turin'
import { venice } from './venice'
import { verona } from './verona'

// Adding a new city? Create a file in src/data/cities/ and add it here.
export const CITIES = [
  rome,
  venice,
  florence,
  milan,
  naples,
  pisa,
  verona,
  bologna,
  amalfi,
  turin,
]

export const CITY_REGIONS = [...new Set(CITIES.map((c) => c.region))]

export const CITY_CATEGORIES = [...new Set(CITIES.flatMap((c) => c.categories))]

export function getCityBySlug(slug) {
  return CITIES.find((c) => c.slug === slug) || null
}

// Flattened searchable collections across all 10 cities
export const ALL_ATTRACTIONS = CITIES.flatMap((city) =>
  city.attractions.map((item) => ({
    ...item,
    citySlug: city.slug,
    cityName: city.name,
    region: city.region,
  }))
)

export const ALL_RESTAURANTS = CITIES.flatMap((city) =>
  city.restaurants.map((item) => ({
    ...item,
    citySlug: city.slug,
    cityName: city.name,
    region: city.region,
  }))
)

export const ALL_HOTELS = CITIES.flatMap((city) =>
  city.hotels.map((item) => ({
    ...item,
    citySlug: city.slug,
    cityName: city.name,
    region: city.region,
  }))
)

export const ALL_ACTIVITIES = CITIES.flatMap((city) =>
  city.activities.map((item) => ({
    ...item,
    citySlug: city.slug,
    cityName: city.name,
    region: city.region,
  }))
)

export const ALL_SOUVENIRS = CITIES.flatMap((city) =>
  city.souvenirs.map((item) => ({
    ...item,
    citySlug: city.slug,
    cityName: city.name,
    region: city.region,
  }))
)
