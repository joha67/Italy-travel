import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  Bus,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Crown,
  Footprints,
  Lightbulb,
  MapPin,
  Plane,
  ShoppingBag,
  Sparkles,
  TrainFront,
  Utensils,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard'
import AttractionCard from '../components/AttractionCard'
import BudgetCalculator from '../components/BudgetCalculator'
import CityCard from '../components/CityCard'
import HotelCard from '../components/HotelCard'
import RestaurantCard from '../components/RestaurantCard'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import SouvenirCard from '../components/SouvenirCard'
import { usePlanner } from '../context/PlannerContext'
import { getLocalizedCities, getLocalizedCityBySlug } from '../utils/localize'
import NotFoundPage from './NotFoundPage'

const SECTION_IDS = [
  'overview',
  'attractions',
  'food',
  'hotels',
  'transport',
  'activities',
  'souvenirs',
  'budget',
  'discounts',
]

function transportIcon(mode = '') {
  const m = mode.toLowerCase()
  if (m.includes('walk') || m.includes('пешк')) return Footprints
  if (m.includes('car') || m.includes('taxi') || m.includes('такси') || m.includes('авто')) return Car
  if (
    m.includes('train') ||
    m.includes('rail') ||
    m.includes('circum') ||
    m.includes('mover') ||
    m.includes('поезд') ||
    m.includes('трамв')
  )
    return TrainFront
  if (
    m.includes('ferry') ||
    m.includes('vaporetto') ||
    m.includes('gondola') ||
    m.includes('water') ||
    m.includes('паром') ||
    m.includes('вапоретто') ||
    m.includes('гондол') ||
    m.includes('водн')
  )
    return Compass
  return Bus
}

export default function CityDetailPage() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const navigate = useNavigate()
  const { updateSettings } = usePlanner()
  const [hotelTab, setHotelTab] = useState('all')

  const city = useMemo(
    () => getLocalizedCityBySlug(slug, i18n.language),
    [slug, i18n.language]
  )

  const otherCities = useMemo(() => {
    if (!city) return []
    const all = getLocalizedCities(i18n.language)
    const idx = all.findIndex((c) => c.slug === city.slug)
    const rotated = [...all.slice(idx + 1), ...all.slice(0, idx)]
    return rotated.slice(0, 3)
  }, [city, i18n.language])

  if (!city) return <NotFoundPage />

  const budgetHotels = city.hotels.filter((h) => h.tier === 'budget')
  const luxuryHotels = city.hotels.filter((h) => h.tier === 'luxury')

  const handlePlanTrip = () => {
    const match = city.recommendedDays.match(/(\d+)/)
    const days = match ? Math.max(2, Number(match[1]) + 1) : 3
    updateSettings({ citySlug: city.slug, days })
    navigate(`/planner?city=${city.slug}`)
  }

  return (
    <div className="animate-fade-in">
      {/* A. HERO */}
      <section className="relative min-h-[58vh] sm:min-h-[64vh] flex items-end overflow-hidden bg-italy-ink">
        <SmartImage
          src={city.heroImage}
          alt={`${city.name}, ${city.region}`}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pb-16 text-white">
          <Link
            to="/cities"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white bg-black/35 backdrop-blur-sm border border-white/20 px-3.5 py-1.5 rounded-full mb-6 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('cityDetail.backToCities')}
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7DCC8] mb-2">
                <MapPin className="w-3.5 h-3.5" />
                {city.region}, {t('cityDetail.countrySuffix')}
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
                {city.name}
              </h1>
              <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
                {city.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePlanTrip}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-italy-green hover:bg-[#23704D] text-white text-sm font-semibold shadow-lg transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                {t('cityDetail.planTrip', { city: city.name })}
              </button>
              <a
                href="#budget"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-sm font-semibold transition-colors"
              >
                <Wallet className="w-4 h-4" />
                {t('cityDetail.estimateBudget')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Anchor Tabs */}
      <div className="sticky top-[67px] lg:top-[75px] z-30 bg-white/95 backdrop-blur-md border-b border-italy-sand/80 shadow-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2.5">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-italy-ink/75 hover:text-italy-green hover:bg-italy-green-light whitespace-nowrap transition-colors"
              >
                {t(`cityDetail.tabs.${id}`)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Info + Intro */}
      <section id="overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 scroll-mt-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-5 border border-italy-sand/80 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-italy-green mb-1">
              <Calendar className="w-4 h-4" />
              {t('cityDetail.quick.bestTime')}
            </div>
            <p className="text-sm font-medium text-italy-ink leading-snug">
              {city.bestTimeToVisit}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-italy-sand/80 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-italy-red mb-1">
              <Compass className="w-4 h-4" />
              {t('cityDetail.quick.recommendedStay')}
            </div>
            <p className="font-serif text-2xl font-bold text-italy-ink">
              {city.recommendedDays}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-italy-sand/80 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-italy-gold mb-1">
              <Wallet className="w-4 h-4" />
              {t('cityDetail.quick.dailyBudget')}
            </div>
            <p className="text-sm font-medium text-italy-ink">
              {t('cityDetail.quick.dailyBudgetRange', {
                low: city.dailyBudget.budget.total,
                high: city.dailyBudget.luxury.total,
              })}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-italy-sand/80 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-italy-muted mb-1">
              <Plane className="w-4 h-4" />
              {t('cityDetail.quick.airports')}
            </div>
            <p className="font-serif text-2xl font-bold text-italy-ink">{city.airportCode}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-italy-ink mb-4">
                {t('cityDetail.welcome', { city: city.name })}
              </h2>
              <p className="text-base sm:text-lg text-italy-muted leading-relaxed">
                {city.shortDescription}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-italy-ink mb-4">
                {t('cityDetail.whyVisit', { city: city.name })}
              </h3>
              <ul className="space-y-3">
                {city.whyVisit.map((reason) => (
                  <li key={reason} className="flex items-start gap-3 text-sm sm:text-[15px] text-italy-ink/90">
                    <CheckCircle2 className="w-5 h-5 text-italy-green shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {city.localTip && (
              <div className="p-5 rounded-3xl bg-italy-green-light border border-italy-green/20 flex items-start gap-3.5">
                <Lightbulb className="w-5 h-5 text-italy-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm text-italy-green mb-1">
                    {t('cityDetail.localTip')}
                  </h4>
                  <p className="text-sm text-italy-ink/85 leading-relaxed">{city.localTip}</p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-italy-beige/80 rounded-3xl p-6 sm:p-7 border border-italy-sand">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-italy-red mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {t('cityDetail.historyEyebrow')}
            </div>
            <h3 className="font-serif text-2xl font-semibold text-italy-ink mb-4">
              {t('cityDetail.historyTitle', { city: city.name })}
            </h3>
            <ol className="space-y-4">
              {city.historicalFacts.map((fact, idx) => (
                <li key={fact} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-italy-red text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-italy-ink/85 leading-relaxed">{fact}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* B. ATTRACTIONS */}
      <section id="attractions" className="bg-italy-beige/55 border-y border-italy-sand/60 py-16 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('cityDetail.attractionsEyebrow')}
            title={t('cityDetail.attractionsTitle', { city: city.name })}
            subtitle={t('cityDetail.attractionsSubtitle')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {city.attractions.map((attraction) => (
              <AttractionCard
                key={attraction.name}
                attraction={attraction}
                cityName={city.name}
                citySlug={city.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. RESTAURANTS & FOOD */}
      <section id="food" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-28">
        <SectionHeading
          eyebrow={t('cityDetail.foodEyebrow')}
          title={t('cityDetail.foodTitle', { city: city.name })}
          subtitle={t('cityDetail.foodSubtitle', { city: city.name, region: city.region })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {city.restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.name}
              restaurant={restaurant}
              cityName={city.name}
              citySlug={city.slug}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-italy-sand/80 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-italy-red mb-2">
            <Utensils className="w-4 h-4" />
            {t('cityDetail.localSpecialties')}
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-italy-ink mb-6">
            {t('cityDetail.traditionalDishes', { city: city.name })}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {city.localDishes.map((dish) => (
              <div key={dish.name} className="group">
                <div className="h-36 rounded-2xl overflow-hidden bg-italy-beige mb-3">
                  <SmartImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-serif text-lg font-semibold text-italy-ink mb-1">
                  {dish.name}
                </h4>
                <p className="text-xs text-italy-muted leading-relaxed">{dish.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. HOTELS */}
      <section id="hotels" className="bg-italy-beige/55 border-y border-italy-sand/60 py-16 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('cityDetail.hotelsEyebrow')}
            title={t('cityDetail.hotelsTitle', { city: city.name })}
            subtitle={t('cityDetail.hotelsSubtitle')}
            action={
              <div className="inline-flex bg-white p-1 rounded-full border border-italy-sand shadow-xs">
                {['all', 'budget', 'luxury'].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setHotelTab(id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      hotelTab === id
                        ? 'bg-italy-green text-white'
                        : 'text-italy-muted hover:text-italy-ink'
                    }`}
                  >
                    {t(`cityDetail.hotelTabs.${id}`)}
                  </button>
                ))}
              </div>
            }
          />

          {(hotelTab === 'all' || hotelTab === 'budget') && (
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-8 h-8 rounded-xl bg-italy-green text-white flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-italy-ink">
                  {t('cityDetail.budgetHotelsTitle')}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {budgetHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.name}
                    hotel={hotel}
                    cityName={city.name}
                    citySlug={city.slug}
                  />
                ))}
              </div>
            </div>
          )}

          {(hotelTab === 'all' || hotelTab === 'luxury') && (
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="w-8 h-8 rounded-xl bg-italy-gold text-white flex items-center justify-center">
                  <Crown className="w-4 h-4" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-italy-ink">
                  {t('cityDetail.luxuryHotelsTitle')}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {luxuryHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.name}
                    hotel={hotel}
                    cityName={city.name}
                    citySlug={city.slug}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* E. TRANSPORTATION */}
      <section id="transport" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-28">
        <SectionHeading
          eyebrow={t('cityDetail.transportEyebrow')}
          title={t('cityDetail.transportTitle', { city: city.name })}
          subtitle={t('cityDetail.transportSubtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {city.transportation.map((item) => {
            const Icon = transportIcon(item.mode)
            return (
              <div
                key={item.mode}
                className="bg-white rounded-3xl p-6 border border-italy-sand/80 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="w-10 h-10 rounded-2xl bg-italy-green-light text-italy-green flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="px-3 py-1 rounded-full bg-italy-beige text-italy-ink text-xs font-bold">
                    {item.price}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2">
                  {item.mode}
                </h3>
                <p className="text-sm text-italy-muted leading-relaxed">{item.info}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* F. ACTIVITIES */}
      <section id="activities" className="bg-italy-beige/55 border-y border-italy-sand/60 py-16 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('cityDetail.activitiesEyebrow')}
            title={t('cityDetail.activitiesTitle', { city: city.name })}
            subtitle={t('cityDetail.activitiesSubtitle')}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {city.activities.map((activity) => (
              <ActivityCard
                key={activity.name}
                activity={activity}
                cityName={city.name}
                citySlug={city.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* G. SOUVENIRS */}
      <section id="souvenirs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-28">
        <SectionHeading
          eyebrow={t('cityDetail.souvenirsEyebrow')}
          title={t('cityDetail.souvenirsTitle', { city: city.name })}
          subtitle={t('cityDetail.souvenirsSubtitle')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {city.souvenirs.map((souvenir) => (
            <SouvenirCard key={souvenir.name} souvenir={souvenir} />
          ))}
        </div>
      </section>

      {/* H. BUDGET CALCULATOR */}
      <section id="budget" className="bg-italy-beige/55 border-y border-italy-sand/60 py-16 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('cityDetail.budgetEyebrow')}
            title={t('cityDetail.budgetTitle', { city: city.name })}
            subtitle={t('cityDetail.budgetSubtitle')}
          />
          <BudgetCalculator city={city} />
        </div>
      </section>

      {/* I. DISCOUNTS */}
      <section id="discounts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-28">
        <SectionHeading
          eyebrow={t('cityDetail.discountsEyebrow')}
          title={t('cityDetail.discountsTitle', { city: city.name })}
          subtitle={t('cityDetail.discountsSubtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {city.discounts.map((disc) => (
            <div
              key={disc.title}
              className="bg-white rounded-3xl p-6 border border-italy-sand/80 shadow-xs flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-italy-green bg-italy-green-light px-3 py-1 rounded-full">
                  <BadgePercent className="w-3.5 h-3.5" />
                  {disc.type}
                </span>
                {disc.verify && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A5A12] bg-[#FEF3DC] border border-[#E7C785] px-2.5 py-1 rounded-full shrink-0">
                    <AlertCircle className="w-3 h-3" />
                    {t('common.verifyTerms')}
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2">
                {disc.title}
              </h3>
              <p className="text-sm text-italy-muted leading-relaxed">{disc.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Stops */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-italy-red mb-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              {t('cityDetail.keepExploring')}
            </div>
            <h2 className="font-serif text-3xl font-semibold text-italy-ink">
              {t('cityDetail.nextStops')}
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-italy-green hover:underline"
          >
            {t('cityDetail.viewAllMap')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherCities.map((c) => (
            <CityCard key={c.slug} city={c} />
          ))}
        </div>
      </section>
    </div>
  )
}
