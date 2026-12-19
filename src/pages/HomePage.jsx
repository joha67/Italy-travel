import {
  ArrowRight,
  Calendar,
  Compass,
  Landmark,
  MapPin,
  Search,
  Sparkles,
  TrainFront,
  Utensils,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import AttractionCard from '../components/AttractionCard'
import CityCard from '../components/CityCard'
import ItalyMap from '../components/ItalyMap'
import SectionHeading from '../components/SectionHeading'
import SmartImage from '../components/SmartImage'
import { IMG } from '../data/images'
import {
  getLocalizedCollections,
  getLocalizedDishes,
  getLocalizedExperiences,
  getLocalizedInspiration,
} from '../utils/localize'

const HERO_QUICK_SLUGS = ['rome', 'venice', 'florence', 'amalfi', 'milan', 'naples']

export default function HomePage() {
  const { t, i18n } = useTranslation()
  const [searchText, setSearchText] = useState('')
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()

  const { cities, attractions } = useMemo(
    () => getLocalizedCollections(i18n.language),
    [i18n.language]
  )
  const dishes = useMemo(() => getLocalizedDishes(i18n.language), [i18n.language])
  const experiences = useMemo(() => getLocalizedExperiences(i18n.language), [i18n.language])
  const inspirations = useMemo(() => getLocalizedInspiration(i18n.language), [i18n.language])

  const citySuggestions = useMemo(() => {
    const q = searchText.trim().toLowerCase()
    if (!q) return cities.slice(0, 6)
    return cities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.slug.includes(q) ||
        c.highlights.some((h) => h.toLowerCase().includes(q))
    )
  }, [searchText, cities])

  const topAttractions = useMemo(() => {
    const picks = [
      'attraction-rome-Colosseum',
      "attraction-venice-St. Mark's Square & Basilica",
      'attraction-florence-Florence Cathedral (Duomo & Brunelleschi’s Dome)',
      'attraction-milan-Duomo di Milano & Rooftop Terraces',
      'attraction-naples-Pompeii Archaeological Park',
      'attraction-pisa-Leaning Tower of Pisa',
    ]
    return picks
      .map((id) => attractions.find((a) => a.sourceId === id))
      .filter(Boolean)
  }, [attractions])

  const handleHeroSearch = (e) => {
    e.preventDefault()
    const match = citySuggestions[0]
    if (match) {
      navigate(`/cities/${match.slug}`)
    } else {
      navigate('/cities')
    }
  }

  return (
    <div className="animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] lg:min-h-[86vh] flex items-center justify-center overflow-hidden bg-italy-ink">
        <SmartImage
          src={IMG.hero_italy}
          alt="Amalfi Coast, Italy"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/38 to-black/72" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold uppercase tracking-[0.2em] text-[#F6F0E5] mb-6 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
            {t('hero.badge')}
          </div>

          <h1
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.2rem] font-bold tracking-tight leading-[1.05] mb-6 animate-fade-up"
            style={{ animationDelay: '0.08s' }}
          >
            {t('hero.title')}
          </h1>

          <p
            className="text-lg sm:text-xl lg:text-2xl text-white/90 font-normal max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up"
            style={{ animationDelay: '0.16s' }}
          >
            {t('hero.subtitle')}
          </p>

          <form
            onSubmit={handleHeroSearch}
            className="relative max-w-2xl mx-auto animate-fade-up"
            style={{ animationDelay: '0.24s' }}
          >
            <div className="flex items-center bg-white rounded-full p-2 shadow-2xl border border-white/60">
              <div className="flex items-center gap-3 pl-4 pr-2 flex-1 min-w-0">
                <Search className="w-5 h-5 text-italy-green shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 180)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full py-2.5 text-sm sm:text-base text-italy-ink placeholder:text-italy-muted outline-none bg-transparent"
                  aria-label={t('hero.searchAria')}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-italy-green hover:bg-italy-green-dark text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                <span className="hidden sm:inline">{t('hero.exploreCity')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {focused && citySuggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-italy-sand overflow-hidden text-left z-30 animate-scale-in">
                <ul className="divide-y divide-italy-sand/40 max-h-72 overflow-y-auto">
                  {citySuggestions.map((city) => (
                    <li key={city.slug}>
                      <Link
                        to={`/cities/${city.slug}`}
                        className="flex items-center gap-3.5 px-4 py-3 hover:bg-italy-beige/70 transition-colors"
                      >
                        <SmartImage
                          src={city.heroImage}
                          alt={city.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-serif text-base font-semibold text-italy-ink">
                            {city.name}
                          </div>
                          <div className="text-xs text-italy-muted truncate">
                            {city.region} • {city.recommendedDays} • {city.highlights.join(', ')}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-italy-green shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </form>

          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs animate-fade-up"
            style={{ animationDelay: '0.32s' }}
          >
            <span className="text-white/75 mr-1 font-medium">{t('hero.popular')}</span>
            {HERO_QUICK_SLUGS.map((slug) => {
              const c = cities.find((x) => x.slug === slug)
              if (!c) return null
              return (
                <Link
                  key={slug}
                  to={`/cities/${slug}`}
                  className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white hover:text-italy-ink backdrop-blur-md border border-white/25 text-white font-medium transition-all"
                >
                  {c.name}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Stats Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-italy-sand/80">
          {[
            { icon: MapPin, label: t('home.stats.citiesLabel'), value: t('home.stats.citiesValue') },
            { icon: Landmark, label: t('home.stats.sightsLabel'), value: t('home.stats.sightsValue') },
            { icon: Utensils, label: t('home.stats.foodLabel'), value: t('home.stats.foodValue') },
            { icon: Calendar, label: t('home.stats.toolsLabel'), value: t('home.stats.toolsValue') },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-2xl bg-italy-green-light text-italy-green flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-italy-ink leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-italy-muted">{stat.label}</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 2. POPULAR DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <SectionHeading
          eyebrow={t('home.popular.eyebrow')}
          title={t('home.popular.title')}
          subtitle={t('home.popular.subtitle')}
          action={
            <Link
              to="/cities"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-italy-green text-italy-green hover:bg-italy-green hover:text-white text-sm font-semibold transition-colors"
            >
              {t('home.popular.cta')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {cities.slice(0, 2).map((city) => (
            <CityCard key={city.slug} city={city} variant="featured" />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.slice(2).map((city) => (
            <CityCard key={city.slug} city={city} />
          ))}
        </div>
      </section>

      {/* 3. RECOMMENDED EXPERIENCES */}
      <section className="bg-italy-beige/70 border-y border-italy-sand/70 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('home.experiences.eyebrow')}
            title={t('home.experiences.title')}
            subtitle={t('home.experiences.subtitle')}
            action={
              <Link
                to="/planner"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-italy-red text-white hover:bg-italy-red-dark text-sm font-semibold transition-colors"
              >
                <Compass className="w-4 h-4" />
                {t('home.experiences.cta')}
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((exp) => (
              <Link
                key={exp.id}
                to={`/cities/${exp.citySlug}#activities`}
                className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-italy-beige">
                  <SmartImage
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
                    {exp.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-xs font-semibold">
                    {exp.price}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-italy-green mb-1.5">
                    {exp.city} • {exp.duration}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2 group-hover:text-italy-red transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-italy-muted leading-relaxed flex-1">
                    {exp.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST ATTRACTIONS IN ITALY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow={t('home.attractions.eyebrow')}
          title={t('home.attractions.title')}
          subtitle={t('home.attractions.subtitle')}
          action={
            <Link
              to="/attractions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-italy-ink/20 hover:border-italy-green hover:text-italy-green text-sm font-semibold transition-colors"
            >
              {t('home.attractions.cta')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topAttractions.map((attraction) => (
            <AttractionCard
              key={attraction.sourceId}
              attraction={attraction}
              showCityBadge
            />
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE ITALY MAP PREVIEW */}
      <section className="bg-italy-ink text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={t('home.map.eyebrow')}
                title={t('home.map.title')}
                subtitle={t('home.map.subtitle')}
                light
              />

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/8 border border-white/12">
                  <TrainFront className="w-5 h-5 text-[#E7DCC8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-white">{t('home.map.railTitle')}</h4>
                    <p className="text-xs text-white/75 mt-0.5">{t('home.map.railDesc')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/8 border border-white/12">
                  <Sparkles className="w-5 h-5 text-[#E7DCC8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-white">{t('home.map.regionsTitle')}</h4>
                    <p className="text-xs text-white/75 mt-0.5">{t('home.map.regionsDesc')}</p>
                  </div>
                </div>
              </div>

              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-italy-green hover:bg-[#23704D] text-white font-semibold text-sm transition-colors shadow-lg"
              >
                {t('home.map.cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <ItalyMap cities={cities} height="460px" showRoute />
            </div>
          </div>
        </div>
      </section>

      {/* 6. ITALIAN FOOD SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow={t('home.food.eyebrow')}
          title={t('home.food.title')}
          subtitle={t('home.food.subtitle')}
          action={
            <Link
              to="/food"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-italy-red text-white hover:bg-italy-red-dark text-sm font-semibold transition-colors"
            >
              {t('home.food.cta')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.slice(0, 6).map((dish) => (
            <Link
              key={dish.id}
              to={`/cities/${dish.bestCitySlug}#food`}
              className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-italy-beige">
                <SmartImage
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
                  {t(`food.dishCategories.${dish.category}`)}
                </span>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-italy-red text-white text-xs font-semibold">
                  {dish.priceRange}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-italy-green mb-1">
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

      {/* 7. TRAVEL INSPIRATION */}
      <section className="bg-italy-beige/70 border-t border-italy-sand/70 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('home.inspiration.eyebrow')}
            title={t('home.inspiration.title')}
            subtitle={t('home.inspiration.subtitle')}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {inspirations.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-italy-beige">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-italy-red mb-2">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-italy-ink mb-3 group-hover:text-italy-green transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-italy-muted leading-relaxed mb-5 flex-1">
                    {item.summary}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-italy-green pt-4 border-t border-italy-sand/60">
                    {item.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
