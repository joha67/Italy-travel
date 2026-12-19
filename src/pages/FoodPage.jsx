import { Search, Utensils, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import RestaurantCard from '../components/RestaurantCard'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { getLocalizedCollections, getLocalizedDishes } from '../utils/localize'

const DISH_CATS = ['All', 'Main', 'Pasta', 'Rice', 'Bakery', 'Dessert', 'Coffee']

export default function FoodPage() {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const [citySlug, setCitySlug] = useState('All')
  const [priceTier, setPriceTier] = useState('All')
  const [dishCat, setDishCat] = useState('All')

  const { cities, restaurants } = useMemo(
    () => getLocalizedCollections(i18n.language),
    [i18n.language]
  )
  const dishes = useMemo(() => getLocalizedDishes(i18n.language), [i18n.language])

  const filteredDishes = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dishes.filter((d) => {
      if (dishCat !== 'All' && d.category !== dishCat) return false
      if (q) {
        const hay = `${d.name} ${d.origin} ${d.description} ${d.category}`.toLowerCase()
        return hay.includes(q)
      }
      return true
    })
  }, [dishes, query, dishCat])

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase()
    return restaurants.filter((r) => {
      if (citySlug !== 'All' && r.citySlug !== citySlug) return false
      if (priceTier !== 'All' && r.priceCategory !== priceTier) return false
      if (q) {
        const hay = `${r.name} ${r.cityName} ${r.cuisine} ${r.mustTry} ${r.description}`.toLowerCase()
        return hay.includes(q)
      }
      return true
    })
  }, [restaurants, query, citySlug, priceTier])

  const reset = () => {
    setQuery('')
    setCitySlug('All')
    setPriceTier('All')
    setDishCat('All')
  }

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-red text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F0E5] mb-3">
            <Utensils className="w-4 h-4" />
            {t('food.eyebrow')}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            {t('food.title')}
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            {t('food.subtitle', { count: restaurants.length })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white rounded-3xl p-5 border border-italy-sand shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-italy-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('food.searchPlaceholder')}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-red"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              aria-label={t('food.allCities')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-red cursor-pointer"
            >
              <option value="All">{t('food.allCities')}</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={priceTier}
              onChange={(e) => setPriceTier(e.target.value)}
              aria-label={t('food.anyPrice')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-red cursor-pointer"
            >
              <option value="All">{t('food.anyPrice')}</option>
              <option value="€">{t('food.price1')}</option>
              <option value="€€">{t('food.price2')}</option>
              <option value="€€€">{t('food.price3')}</option>
            </select>
          </div>
        </div>
      </section>

      <section id="dishes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 scroll-mt-24">
        <SectionHeading
          eyebrow={t('food.dishesEyebrow')}
          title={t('food.dishesTitle')}
          subtitle={t('food.dishesSubtitle')}
          action={
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {DISH_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDishCat(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    dishCat === cat
                      ? 'bg-italy-red text-white'
                      : 'bg-white border border-italy-sand text-italy-ink/80 hover:border-italy-red/40'
                  }`}
                >
                  {t(`food.dishCategories.${cat}`)}
                </button>
              ))}
            </div>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDishes.map((dish) => (
            <Link
              key={dish.id}
              to={`/cities/${dish.bestCitySlug}#food`}
              className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-italy-beige">
                <SmartImage
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
                  {t(`food.dishCategories.${dish.category}`)}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-italy-ink/80 text-white text-xs font-semibold">
                  {dish.priceRange}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-italy-green mb-1">
                  {dish.origin}
                </span>
                <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2 group-hover:text-italy-red transition-colors">
                  {dish.name}
                </h3>
                <p className="text-sm text-italy-muted leading-relaxed flex-1">
                  {dish.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="restaurants" className="bg-italy-beige/65 border-t border-italy-sand/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-italy-green mb-2">
                {t('food.restaurantsEyebrow')}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-italy-ink">
                {t('food.restaurantsTitle', { count: filteredRestaurants.length })}
              </h2>
            </div>
            {(query || citySlug !== 'All' || priceTier !== 'All' || dishCat !== 'All') && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-italy-red hover:underline cursor-pointer self-start"
              >
                <X className="w-3.5 h-3.5" />
                {t('common.resetAllFilters')}
              </button>
            )}
          </div>

          {filteredRestaurants.length === 0 ? (
            <div className="bg-white rounded-3xl border border-italy-sand p-12 text-center">
              <h3 className="font-serif text-2xl font-semibold mb-2">{t('food.emptyTitle')}</h3>
              <p className="text-sm text-italy-muted mb-5">{t('food.emptyDesc')}</p>
              <button
                type="button"
                onClick={reset}
                className="px-5 py-2.5 rounded-full bg-italy-red text-white text-sm font-semibold cursor-pointer"
              >
                {t('food.showAll')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.sourceId}
                  restaurant={restaurant}
                  showCityBadge
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
