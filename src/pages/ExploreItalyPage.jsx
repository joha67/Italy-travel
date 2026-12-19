import { ArrowRight, Compass, Info, MapPin, Route, TrainFront } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ItalyMap from '../components/ItalyMap'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { CITY_REGIONS } from '../data/cities'
import {
  getLocalizedCities,
  getLocalizedTrainConnections,
  getLocalizedTravelEssentials,
} from '../utils/localize'

export default function ExploreItalyPage() {
  const { t, i18n } = useTranslation()
  const [regionFilter, setRegionFilter] = useState('All')
  const [selectedSlug, setSelectedSlug] = useState('rome')
  const [showRoute, setShowRoute] = useState(true)

  const cities = useMemo(() => getLocalizedCities(i18n.language), [i18n.language])
  const trainConnections = useMemo(
    () => getLocalizedTrainConnections(i18n.language),
    [i18n.language]
  )
  const essentials = useMemo(
    () => getLocalizedTravelEssentials(i18n.language),
    [i18n.language]
  )

  const filteredCities = useMemo(() => {
    if (regionFilter === 'All') return cities
    return cities.filter((c) => c.regionKey === regionFilter)
  }, [regionFilter, cities])

  const selectedCity = useMemo(
    () => filteredCities.find((c) => c.slug === selectedSlug) || filteredCities[0] || cities[0],
    [filteredCities, selectedSlug, cities]
  )

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-ink text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7DCC8] mb-3">
            <Compass className="w-4 h-4" />
            {t('explore.eyebrow')}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            {t('explore.title')}
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {t('explore.subtitle')}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {['All', ...CITY_REGIONS].map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  regionFilter === reg
                    ? 'bg-italy-green text-white shadow-sm'
                    : 'bg-white text-italy-ink/80 border border-italy-sand hover:border-italy-green/50'
                }`}
              >
                {reg === 'All' ? t('explore.allRegions') : t(`regions.${reg}`)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowRoute((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer self-start md:self-auto ${
              showRoute
                ? 'bg-italy-red-light text-italy-red border-italy-red/30'
                : 'bg-white text-italy-muted border-italy-sand'
            }`}
          >
            <Route className="w-4 h-4" />
            {showRoute ? t('explore.hideRoute') : t('explore.showRoute')}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <ItalyMap
              cities={filteredCities}
              height="560px"
              activeSlug={selectedCity.slug}
              showRoute={showRoute && regionFilter === 'All'}
              onSelectCity={(city) => setSelectedSlug(city.slug)}
            />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-3xl overflow-hidden border border-italy-sand shadow-md">
              <div className="relative h-48 bg-italy-beige">
                <SmartImage
                  src={selectedCity.heroImage}
                  alt={selectedCity.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#E7DCC8] font-semibold">
                    {selectedCity.region}
                  </div>
                  <h2 className="font-serif text-3xl font-bold">{selectedCity.name}</h2>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-italy-muted leading-relaxed mb-4">
                  {selectedCity.shortDescription}
                </p>
                <div className="grid grid-cols-2 gap-2.5 text-xs mb-4">
                  <div className="bg-italy-cream rounded-2xl p-3 border border-italy-sand/60">
                    <span className="block text-italy-muted">{t('explore.recommended')}</span>
                    <span className="font-bold text-italy-ink">{selectedCity.recommendedDays}</span>
                  </div>
                  <div className="bg-italy-cream rounded-2xl p-3 border border-italy-sand/60">
                    <span className="block text-italy-muted">{t('explore.budgetFrom')}</span>
                    <span className="font-bold text-italy-ink">
                      ~€{selectedCity.dailyBudget.budget.total}{t('common.perDay')}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/cities/${selectedCity.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-italy-green hover:bg-italy-green-dark text-white text-sm font-semibold transition-colors"
                >
                  {t('explore.openCityBtn', { city: selectedCity.name })}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-4 border border-italy-sand shadow-sm max-h-64 overflow-y-auto">
              <div className="text-xs font-semibold uppercase tracking-wider text-italy-muted px-2 mb-2">
                {t('explore.jumpTo', { count: filteredCities.length })}
              </div>
              <div className="space-y-1">
                {filteredCities.map((city) => {
                  const active = city.slug === selectedCity.slug
                  return (
                    <button
                      key={city.slug}
                      type="button"
                      onClick={() => setSelectedSlug(city.slug)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-italy-green-light text-italy-green font-semibold'
                          : 'hover:bg-italy-beige/70 text-italy-ink'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-italy-red" />
                        {city.name}
                      </span>
                      <span className="text-xs text-italy-muted">{city.region}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-italy-beige/70 border-y border-italy-sand/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('explore.railEyebrow')}
            title={t('explore.railTitle')}
            subtitle={t('explore.railSubtitle')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {trainConnections.map((conn) => (
              <div
                key={`${conn.from}-${conn.to}`}
                className="bg-white rounded-2xl p-4 border border-italy-sand/70 shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-italy-green text-xs font-semibold mb-2">
                  <TrainFront className="w-4 h-4" />
                  {conn.time}
                </div>
                <div className="font-serif text-lg font-semibold text-italy-ink">
                  {conn.from} → {conn.to}
                </div>
                <div className="text-xs text-italy-muted mt-1">{conn.estimate}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          eyebrow={t('explore.essentialsEyebrow')}
          title={t('explore.essentialsTitle')}
          subtitle={t('explore.essentialsSubtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {essentials.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-6 border border-italy-sand/70 shadow-xs"
            >
              <div className="w-9 h-9 rounded-xl bg-italy-green-light text-italy-green flex items-center justify-center mb-3">
                <Info className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-italy-muted leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
