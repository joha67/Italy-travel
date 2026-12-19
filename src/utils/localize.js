import { CITIES_RU } from '../data/ru/cities'
import { TRADITIONAL_DISHES_RU } from '../data/ru/food'
import {
  ABOUT_FAQS_RU,
  RECOMMENDED_EXPERIENCES_RU,
  TRAIN_CONNECTIONS_RU,
  TRAVEL_ESSENTIALS_RU,
  TRAVEL_INSPIRATION_RU,
} from '../data/ru/siteContent'
import { CITIES } from '../data/cities'
import { TRADITIONAL_DISHES } from '../data/food'
import {
  ABOUT_FAQS,
  RECOMMENDED_EXPERIENCES,
  TRAIN_CONNECTIONS,
  TRAVEL_ESSENTIALS,
  TRAVEL_INSPIRATION,
} from '../data/siteContent'

export function isRussian(language) {
  return Boolean(language && language.startsWith('ru'))
}

export function localizeCity(city, language) {
  if (!city) return null
  if (!isRussian(language)) return city
  const ru = CITIES_RU[city.slug]
  if (!ru) return city

  return {
    ...city,
    name: ru.name || city.name,
    regionEn: city.region,
    region: ru.region || city.region,
    tagline: ru.tagline || city.tagline,
    shortDescription: ru.shortDescription || city.shortDescription,
    highlights: ru.highlights || city.highlights,
    bestTimeToVisit: ru.bestTimeToVisit || city.bestTimeToVisit,
    recommendedDays: ru.recommendedDays || city.recommendedDays,
    localTip: ru.localTip || city.localTip,
    historicalFacts: ru.historicalFacts || city.historicalFacts,
    whyVisit: ru.whyVisit || city.whyVisit,
    attractions: city.attractions.map((item, idx) => ({
      ...item,
      ...(ru.attractions?.[idx] || {}),
      originalName: item.name,
      sourceKey: `attraction-${city.slug}-${item.name}`,
    })),
    restaurants: city.restaurants.map((item, idx) => ({
      ...item,
      ...(ru.restaurants?.[idx] || {}),
      originalName: item.name,
      sourceKey: `restaurant-${city.slug}-${item.name}`,
    })),
    localDishes: city.localDishes.map((item, idx) => ({
      ...item,
      ...(ru.localDishes?.[idx] || {}),
    })),
    hotels: city.hotels.map((item, idx) => ({
      ...item,
      ...(ru.hotels?.[idx] || {}),
    })),
    transportation: city.transportation.map((item, idx) => ({
      ...item,
      ...(ru.transportation?.[idx] || {}),
    })),
    activities: city.activities.map((item, idx) => ({
      ...item,
      ...(ru.activities?.[idx] || {}),
      originalName: item.name,
      sourceKey: `activity-${city.slug}-${item.name}`,
    })),
    souvenirs: city.souvenirs.map((item, idx) => ({
      ...item,
      ...(ru.souvenirs?.[idx] || {}),
    })),
    discounts: city.discounts.map((item, idx) => ({
      ...item,
      ...(ru.discounts?.[idx] || {}),
    })),
  }
}

export function getLocalizedCities(language) {
  return CITIES.map((city) => {
    const localized = localizeCity(city, language)
    // Preserve stable English region/category keys for filtering while displaying localized labels
    return {
      ...localized,
      regionKey: city.region,
      categoryKeys: city.categories,
    }
  })
}

export function getLocalizedCityBySlug(slug, language) {
  const city = CITIES.find((c) => c.slug === slug)
  if (!city) return null
  return {
    ...localizeCity(city, language),
    regionKey: city.region,
    categoryKeys: city.categories,
  }
}

export function getLocalizedCollections(language) {
  const cities = getLocalizedCities(language)
  const attractions = cities.flatMap((city) =>
    city.attractions.map((item, idx) => {
      const enCity = CITIES.find((c) => c.slug === city.slug)
      return {
        ...item,
        citySlug: city.slug,
        cityName: city.name,
        region: city.region,
        regionKey: city.regionKey,
        sourceId: `attraction-${city.slug}-${enCity.attractions[idx].name}`,
      }
    })
  )
  const restaurants = cities.flatMap((city) =>
    city.restaurants.map((item, idx) => {
      const enCity = CITIES.find((c) => c.slug === city.slug)
      return {
        ...item,
        citySlug: city.slug,
        cityName: city.name,
        region: city.region,
        sourceId: `restaurant-${city.slug}-${enCity.restaurants[idx].name}`,
      }
    })
  )
  const hotels = cities.flatMap((city) =>
    city.hotels.map((item) => ({
      ...item,
      citySlug: city.slug,
      cityName: city.name,
      region: city.region,
    }))
  )
  const activities = cities.flatMap((city) =>
    city.activities.map((item, idx) => {
      const enCity = CITIES.find((c) => c.slug === city.slug)
      return {
        ...item,
        citySlug: city.slug,
        cityName: city.name,
        region: city.region,
        sourceId: `activity-${city.slug}-${enCity.activities[idx].name}`,
      }
    })
  )
  return { cities, attractions, restaurants, hotels, activities }
}

export function getLocalizedDishes(language) {
  if (!isRussian(language)) return TRADITIONAL_DISHES
  return TRADITIONAL_DISHES.map((dish) => ({
    ...dish,
    ...(TRADITIONAL_DISHES_RU[dish.id] || {}),
  }))
}

export function getLocalizedExperiences(language) {
  if (!isRussian(language)) return RECOMMENDED_EXPERIENCES
  return RECOMMENDED_EXPERIENCES.map((exp) => ({
    ...exp,
    ...(RECOMMENDED_EXPERIENCES_RU[exp.id] || {}),
  }))
}

export function getLocalizedInspiration(language) {
  if (!isRussian(language)) return TRAVEL_INSPIRATION
  return TRAVEL_INSPIRATION.map((item) => ({
    ...item,
    ...(TRAVEL_INSPIRATION_RU[item.id] || {}),
  }))
}

export function getLocalizedTrainConnections(language) {
  return isRussian(language) ? TRAIN_CONNECTIONS_RU : TRAIN_CONNECTIONS
}

export function getLocalizedTravelEssentials(language) {
  return isRussian(language) ? TRAVEL_ESSENTIALS_RU : TRAVEL_ESSENTIALS
}

export function getLocalizedFaqs(language) {
  return isRussian(language) ? ABOUT_FAQS_RU : ABOUT_FAQS
}
