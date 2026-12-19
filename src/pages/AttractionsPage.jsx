import { Landmark, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import AttractionCard from '../components/AttractionCard'
import { getLocalizedCollections } from '../utils/localize'

export default function AttractionsPage() {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const [citySlug, setCitySlug] = useState('All')
  const [category, setCategory] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')

  const { cities, attractions } = useMemo(
    () => getLocalizedCollections(i18n.language),
    [i18n.language]
  )

  const categories = useMemo(
    () => ['All', ...new Set(attractions.map((a) => a.category))].sort(),
    [attractions]
  )

  const activeCategory = categories.includes(category) ? category : 'All'

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return attractions.filter((a) => {
      if (q) {
        const hay = `${a.name} ${a.cityName} ${a.region} ${a.category} ${a.description} ${a.location} ${a.originalName || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (citySlug !== 'All' && a.citySlug !== citySlug) return false
      if (activeCategory !== 'All' && a.category !== activeCategory) return false
      const val = a.priceValue ?? 0
      if (priceFilter === 'free' && val > 0) return false
      if (priceFilter === 'under15' && (val === 0 || val > 15)) return false
      if (priceFilter === 'over15' && val <= 15) return false
      return true
    })
  }, [attractions, query, citySlug, activeCategory, priceFilter])

  const reset = () => {
    setQuery('')
    setCitySlug('All')
    setCategory('All')
    setPriceFilter('All')
  }

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-beige/80 border-b border-italy-sand/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-italy-red mb-3">
            <Landmark className="w-4 h-4" />
            {t('attractions.eyebrow')}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-italy-ink mb-4">
            {t('attractions.title')}
          </h1>
          <p className="text-base sm:text-lg text-italy-muted max-w-2xl leading-relaxed">
            {t('attractions.subtitle', { count: attractions.length })}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-5 border border-italy-sand shadow-sm mb-8 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-italy-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('attractions.searchPlaceholder')}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              aria-label={t('attractions.allCities')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
            >
              <option value="All">{t('attractions.allCities')}</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={activeCategory}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={t('attractions.allCategories')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? t('attractions.allCategories') : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              aria-label={t('attractions.anyPrice')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
            >
              <option value="All">{t('attractions.anyPrice')}</option>
              <option value="free">{t('attractions.freeEntry')}</option>
              <option value="under15">{t('attractions.under15')}</option>
              <option value="over15">{t('attractions.over15')}</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6 text-sm text-italy-muted">
          <span>{t('attractions.showing', { count: filtered.length })}</span>
          {(query || citySlug !== 'All' || activeCategory !== 'All' || priceFilter !== 'All') && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-italy-red hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              {t('common.resetFilters')}
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-italy-sand p-12 text-center">
            <h3 className="font-serif text-2xl font-semibold mb-2">{t('attractions.emptyTitle')}</h3>
            <p className="text-sm text-italy-muted mb-5">{t('attractions.emptyDesc')}</p>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 rounded-full bg-italy-green text-white text-sm font-semibold cursor-pointer"
            >
              {t('attractions.showAll')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((attraction) => (
              <AttractionCard
                key={attraction.sourceId}
                attraction={attraction}
                showCityBadge
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
