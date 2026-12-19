import {
  ArrowRight,
  Compass,
  Hotel,
  Landmark,
  MapPin,
  Search,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { getLocalizedCollections, getLocalizedDishes } from '../utils/localize'

const TAB_IDS = ['all', 'cities', 'attractions', 'restaurants', 'hotels', 'activities']

export default function SearchModal({ open, onClose }) {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState('all')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 40)
      return () => clearTimeout(id)
    }
  }, [open])

  const handleClose = () => {
    setQuery('')
    setTab('all')
    onClose()
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setQuery('')
        setTab('all')
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const { cities, attractions, restaurants, hotels, activities } = getLocalizedCollections(i18n.language)
    const dishList = getLocalizedDishes(i18n.language)
    const q = query.trim().toLowerCase()
    const matches = (str) => !q || (str && str.toLowerCase().includes(q))

    const cityHits = cities
      .filter(
        (c) =>
          matches(c.name) ||
          matches(c.region) ||
          matches(c.tagline) ||
          matches(c.shortDescription) ||
          matches(c.slug)
      )
      .map((c) => ({
        id: `city-${c.slug}`,
        group: 'cities',
        title: c.name,
        subtitle: `${c.region} • ${c.recommendedDays}`,
        to: `/cities/${c.slug}`,
        icon: MapPin,
        badge: t('search.badges.city'),
      }))

    const attHits = attractions
      .filter(
        (a) =>
          matches(a.name) ||
          matches(a.cityName) ||
          matches(a.category) ||
          matches(a.description) ||
          matches(a.originalName)
      )
      .slice(0, q ? 12 : 4)
      .map((a) => ({
        id: `att-${a.citySlug}-${a.name}`,
        group: 'attractions',
        title: a.name,
        subtitle: `${a.cityName} • ${a.priceLabel}`,
        to: `/cities/${a.citySlug}#attractions`,
        icon: Landmark,
        badge: t('search.badges.attraction'),
      }))

    const resHits = restaurants
      .filter(
        (r) =>
          matches(r.name) ||
          matches(r.cityName) ||
          matches(r.cuisine) ||
          matches(r.mustTry)
      )
      .slice(0, q ? 10 : 3)
      .map((r) => ({
        id: `res-${r.citySlug}-${r.name}`,
        group: 'restaurants',
        title: r.name,
        subtitle: `${r.cityName} • ${r.cuisine} (${r.priceCategory})`,
        to: `/cities/${r.citySlug}#food`,
        icon: Utensils,
        badge: t('search.badges.restaurant'),
      }))

    const dishHits = dishList
      .filter((d) => matches(d.name) || matches(d.origin) || matches(d.description))
      .slice(0, q ? 6 : 2)
      .map((d) => ({
        id: `dish-${d.id}`,
        group: 'restaurants',
        title: d.name,
        subtitle: t('search.traditionalDishOrigin', { origin: d.origin }),
        to: `/food#dishes`,
        icon: Utensils,
        badge: t('search.badges.dish'),
      }))

    const hotHits = hotels
      .filter(
        (h) =>
          matches(h.name) ||
          matches(h.cityName) ||
          matches(h.category) ||
          matches(h.tier)
      )
      .slice(0, q ? 10 : 3)
      .map((h) => ({
        id: `hot-${h.citySlug}-${h.name}`,
        group: 'hotels',
        title: h.name,
        subtitle: `${h.cityName} • ${
          h.tier === 'luxury' ? t('search.vipLuxury') : t('search.budget')
        } (${h.pricePerNight})`,
        to: `/cities/${h.citySlug}#hotels`,
        icon: Hotel,
        badge: t('search.badges.hotel'),
      }))

    const actHits = activities
      .filter(
        (a) =>
          matches(a.name) ||
          matches(a.cityName) ||
          matches(a.category) ||
          matches(a.description)
      )
      .slice(0, q ? 8 : 3)
      .map((a) => ({
        id: `act-${a.citySlug}-${a.name}`,
        group: 'activities',
        title: a.name,
        subtitle: `${a.cityName} • ${a.costLabel}`,
        to: `/cities/${a.citySlug}#activities`,
        icon: Compass,
        badge: t('search.badges.activity'),
      }))

    const all = [...cityHits, ...attHits, ...resHits, ...dishHits, ...hotHits, ...actHits]
    return tab === 'all' ? all : all.filter((item) => item.group === tab)
  }, [query, tab, i18n.language, t])

  if (!open) return null

  const handleSelect = (to) => {
    navigate(to)
    handleClose()
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/55 backdrop-blur-xs animate-fade-in"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('search.dialogAria')}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-italy-sand overflow-hidden animate-scale-in"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-italy-sand/70">
          <Search className="w-5 h-5 text-italy-green shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full text-base outline-none bg-transparent text-italy-ink placeholder:text-italy-muted/70"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-italy-muted hover:text-italy-ink cursor-pointer"
            >
              {t('common.clear')}
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('common.close')}
            className="p-1.5 rounded-full hover:bg-italy-beige transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-italy-muted" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-5 py-2.5 bg-italy-cream border-b border-italy-sand/60 overflow-x-auto no-scrollbar">
          {TAB_IDS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-italy-green text-white'
                  : 'text-italy-muted hover:bg-white hover:text-italy-ink'
              }`}
            >
              {t(`search.tabs.${id}`)}
            </button>
          ))}
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3">
          {!query && (
            <div className="px-3 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-italy-muted flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-italy-gold" />
              {t('search.popularSuggestions')}
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-lg text-italy-ink mb-1">{t('search.noMatchesTitle')}</p>
              <p className="text-sm text-italy-muted">{t('search.noMatchesDesc')}</p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.slice(0, 24).map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.to)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-italy-beige/80 transition-colors text-left group cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-xl bg-italy-green-light text-italy-green flex items-center justify-center shrink-0 group-hover:bg-italy-green group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-italy-ink truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-italy-muted truncate">{item.subtitle}</div>
                      </div>
                      <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-italy-cream border border-italy-sand/70 text-[10px] font-semibold text-italy-muted">
                        {item.badge}
                      </span>
                      <ArrowRight className="w-4 h-4 text-italy-muted group-hover:text-italy-green group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
