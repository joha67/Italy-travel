import { Crown, ExternalLink, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'

export default function HotelCard({ hotel, cityName, citySlug, showCityBadge = false }) {
  const { t } = useTranslation()
  const isLuxury = hotel.tier === 'luxury'
  const resolvedCitySlug = citySlug || hotel.citySlug
  const resolvedCityName = cityName || hotel.cityName

  return (
    <article
      className={`group rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full ${
        isLuxury
          ? 'bg-white border-italy-gold/45 ring-1 ring-italy-gold/15'
          : 'bg-white border-italy-sand/70'
      }`}
    >
      <div className="relative h-52 overflow-hidden bg-italy-beige">
        <SmartImage
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {showCityBadge && resolvedCityName && (
            <Link
              to={`/cities/${resolvedCitySlug}`}
              className="px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold hover:bg-white"
            >
              {resolvedCityName}
            </Link>
          )}
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
              isLuxury ? 'bg-italy-gold text-white' : 'bg-italy-green text-white'
            }`}
          >
            {isLuxury && <Crown className="w-3 h-3" />}
            {isLuxury ? t('cards.vipLuxury') : t('cards.budgetFriendly')}
          </span>
        </div>
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-xs font-medium">
          {hotel.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl font-semibold text-italy-ink mb-1">
          {hotel.name}
        </h3>
        <div className="flex items-start gap-1.5 text-xs text-italy-muted mb-3">
          <MapPin className="w-3.5 h-3.5 text-italy-red shrink-0 mt-0.5" />
          <span>{hotel.location}</span>
        </div>
        <p className="text-sm text-italy-muted leading-relaxed mb-4">
          {hotel.description}
        </p>

        <div className="mt-auto pt-4 border-t border-italy-sand/60 flex items-end justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-italy-muted">
              {t('common.perNight')}
            </span>
            <span className="font-serif text-xl font-bold text-italy-ink">
              {hotel.pricePerNight}
            </span>
          </div>

          {hotel.bookingUrl && (
            <a
              href={hotel.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                isLuxury
                  ? 'bg-italy-ink text-white hover:bg-italy-gold'
                  : 'bg-italy-green text-white hover:bg-italy-green-dark'
              }`}
              title={t('common.externalLinkTitle')}
            >
              {t('common.checkRates')}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
