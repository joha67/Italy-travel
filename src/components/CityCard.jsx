import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'

export default function CityCard({ city, variant = 'default' }) {
  const { t } = useTranslation()
  const dailyBudget = city.dailyBudget?.budget?.total ?? 95

  if (variant === 'featured') {
    return (
      <Link
        to={`/cities/${city.slug}`}
        className="group relative flex flex-col justify-end overflow-hidden rounded-3xl min-h-[380px] shadow-md hover:shadow-2xl transition-all duration-500"
      >
        <SmartImage
          src={city.heroImage}
          alt={`${city.name}, ${city.region}`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 p-7 text-white">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E7DCC8] font-medium mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{city.region}</span>
          </div>
          <h3 className="font-serif text-3xl font-semibold mb-2">{city.name}</h3>
          <p className="text-sm text-white/85 line-clamp-2 mb-4 max-w-md">{city.tagline}</p>
          <div className="flex items-center justify-between pt-4 border-t border-white/20 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Calendar className="w-4 h-4 text-[#E7DCC8]" />
              {city.recommendedDays}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:translate-x-1 transition-transform">
              {t('common.exploreGuide')}
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/cities/${city.slug}`}
      className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden bg-italy-beige">
        <SmartImage
          src={city.heroImage}
          alt={`${city.name}, ${city.region}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-italy-ink text-xs font-semibold shadow-sm">
          <MapPin className="w-3 h-3 text-italy-red" />
          {city.region}
        </span>
        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-italy-green/92 text-white text-xs font-medium">
          {t('common.from')} ~€{dailyBudget}{t('common.perDay')}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-2xl font-semibold text-italy-ink group-hover:text-italy-green transition-colors">
            {city.name}
          </h3>
          <span className="text-xs font-medium text-italy-muted bg-italy-beige px-2.5 py-1 rounded-full shrink-0 mt-1">
            {city.recommendedDays}
          </span>
        </div>

        <p className="text-sm text-italy-muted leading-relaxed line-clamp-2 mb-4">
          {city.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {city.highlights?.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-italy-cream text-italy-ink/80 border border-italy-sand/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-italy-sand/60 text-sm font-semibold text-italy-green">
          <span>{t('common.openCityGuide')}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
