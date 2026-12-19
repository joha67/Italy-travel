import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import CityCard from '../components/CityCard'
import { CITY_CATEGORIES, CITY_REGIONS } from '../data/cities'
import { getLocalizedCities } from '../utils/localize'

export default function CitiesPage() {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All')
  const [category, setCategory] = useState('All')
  const [budgetLevel, setBudgetLevel] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const cities = useMemo(() => getLocalizedCities(i18n.language), [i18n.language])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = cities.filter((c) => {
      if (q) {
        const hay = `${c.name} ${c.region} ${c.slug} ${c.tagline} ${c.shortDescription} ${c.highlights.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (region !== 'All' && c.regionKey !== region) return false
      if (category !== 'All' && !c.categoryKeys.includes(category)) return false
      const daily = c.dailyBudget.budget.total
      if (budgetLevel === 'value' && daily > 115) return false
      if (budgetLevel === 'mid' && (daily <= 115 || daily > 142)) return false
      if (budgetLevel === 'splurge' && daily <= 142) return false
      return true
    })

    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name, i18n.language))
    if (sortBy === 'budget-low') return [...list].sort((a, b) => a.dailyBudget.budget.total - b.dailyBudget.budget.total)
    if (sortBy === 'budget-high') return [...list].sort((a, b) => b.dailyBudget.luxury.total - a.dailyBudget.luxury.total)
    return list
  }, [cities, query, region, category, budgetLevel, sortBy, i18n.language])

  const resetFilters = () => {
    setQuery('')
    setRegion('All')
    setCategory('All')
    setBudgetLevel('All')
    setSortBy('popular')
  }

  const hasFilters = query || region !== 'All' || category !== 'All' || budgetLevel !== 'All'

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-beige/80 border-b border-italy-sand/70 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-italy-red mb-3">
            {t('cities.eyebrow')}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-italy-ink mb-4">
            {t('cities.title')}
          </h1>
          <p className="text-base sm:text-lg text-italy-muted max-w-2xl leading-relaxed">
            {t('cities.subtitle')}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-5 border border-italy-sand shadow-sm mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-italy-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('cities.searchPlaceholder')}
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                aria-label={t('cities.filterRegionAria')}
                className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
              >
                <option value="All">{t('cities.allRegions')}</option>
                {CITY_REGIONS.map((r) => (
                  <option key={r} value={r}>{t(`regions.${r}`)}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={budgetLevel}
                onChange={(e) => setBudgetLevel(e.target.value)}
                aria-label={t('cities.filterBudgetAria')}
                className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
              >
                <option value="All">{t('cities.anyBudget')}</option>
                <option value="value">{t('cities.budgetValue')}</option>
                <option value="mid">{t('cities.budgetMid')}</option>
                <option value="splurge">{t('cities.budgetSplurge')}</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label={t('cities.sortAria')}
                className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
              >
                <option value="popular">{t('cities.sortPopular')}</option>
                <option value="name">{t('cities.sortName')}</option>
                <option value="budget-low">{t('cities.sortBudgetLow')}</option>
                <option value="budget-high">{t('cities.sortBudgetHigh')}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-italy-sand/50">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <SlidersHorizontal className="w-3.5 h-3.5 text-italy-muted mr-1 shrink-0" />
              {['All', ...CITY_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-italy-green text-white'
                      : 'bg-italy-beige/70 text-italy-ink/80 hover:bg-italy-beige'
                  }`}
                >
                  {cat === 'All' ? t('common.all') : t(`cityCategories.${cat}`)}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-italy-red hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                {t('common.resetFilters')}
              </button>
            )}
          </div>
        </div>

        <p className="text-sm text-italy-muted mb-6">
          {t('cities.showing', { shown: filtered.length, total: cities.length })}
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-italy-sand p-12 text-center">
            <h3 className="font-serif text-2xl font-semibold text-italy-ink mb-2">
              {t('cities.emptyTitle')}
            </h3>
            <p className="text-sm text-italy-muted mb-5">{t('cities.emptyDesc')}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full bg-italy-green text-white text-sm font-semibold cursor-pointer"
            >
              {t('cities.showAll')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
