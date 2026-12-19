import { Crown, Hotel, Info, Search, Wallet, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import HotelCard from '../components/HotelCard'
import { getLocalizedCollections } from '../utils/localize'

export default function HotelsPage() {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const [citySlug, setCitySlug] = useState('All')
  const [tier, setTier] = useState('All')

  const { cities, hotels } = useMemo(
    () => getLocalizedCollections(i18n.language),
    [i18n.language]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return hotels.filter((h) => {
      if (citySlug !== 'All' && h.citySlug !== citySlug) return false
      if (tier !== 'All' && h.tier !== tier) return false
      if (q) {
        const hay = `${h.name} ${h.cityName} ${h.region} ${h.category} ${h.description} ${h.location}`.toLowerCase()
        return hay.includes(q)
      }
      return true
    })
  }, [hotels, query, citySlug, tier])

  const budgetCount = filtered.filter((h) => h.tier === 'budget').length
  const luxuryCount = filtered.filter((h) => h.tier === 'luxury').length

  const reset = () => {
    setQuery('')
    setCitySlug('All')
    setTier('All')
  }

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-ink text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7DCC8] mb-3">
            <Hotel className="w-4 h-4" />
            {t('hotels.eyebrow')}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            {t('hotels.title')}
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {t('hotels.subtitle')}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-5 border border-italy-sand shadow-sm mb-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-italy-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('hotels.searchPlaceholder')}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              aria-label={t('hotels.allCities')}
              className="w-full px-3.5 py-2.5 rounded-full bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green cursor-pointer"
            >
              <option value="All">{t('hotels.allCities')}</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 flex items-center gap-1.5 bg-italy-cream p-1 rounded-full border border-italy-sand">
            {[
              { id: 'All', label: t('hotels.allStays') },
              { id: 'budget', label: t('hotels.budget'), icon: Wallet },
              { id: 'luxury', label: t('hotels.luxury'), icon: Crown },
            ].map((item) => {
              const Icon = item.icon
              const active = tier === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTier(item.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? item.id === 'luxury'
                        ? 'bg-italy-gold text-white'
                        : 'bg-italy-green text-white'
                      : 'text-italy-muted hover:text-italy-ink'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-italy-beige/80 border border-italy-sand/70 text-xs text-italy-muted mb-8">
          <Info className="w-4 h-4 text-italy-gold shrink-0 mt-0.5" />
          <span>{t('hotels.notice')}</span>
        </div>

        <div className="flex items-center justify-between mb-6 text-sm text-italy-muted">
          <span>
            {t('hotels.showing', {
              total: filtered.length,
              budget: budgetCount,
              luxury: luxuryCount,
            })}
          </span>
          {(query || citySlug !== 'All' || tier !== 'All') && (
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
            <h3 className="font-serif text-2xl font-semibold mb-2">{t('hotels.emptyTitle')}</h3>
            <p className="text-sm text-italy-muted mb-5">{t('hotels.emptyDesc')}</p>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 rounded-full bg-italy-green text-white text-sm font-semibold cursor-pointer"
            >
              {t('hotels.showAll')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((hotel) => (
              <HotelCard
                key={`${hotel.citySlug}-${hotel.name}`}
                hotel={hotel}
                showCityBadge
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
