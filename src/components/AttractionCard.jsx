import { Check, ExternalLink, Info, MapPin, Plus, Ticket } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { usePlanner } from '../context/PlannerContext'
import SmartImage from './SmartImage'

export default function AttractionCard({
  attraction,
  cityName,
  citySlug,
  showCityBadge = false,
}) {
  const { t } = useTranslation()
  const [showFact, setShowFact] = useState(false)
  const { addItem, hasItem } = usePlanner()
  const resolvedCitySlug = citySlug || attraction.citySlug
  const resolvedCityName = cityName || attraction.cityName
  const sourceId =
    attraction.sourceId ||
    attraction.sourceKey ||
    `attraction-${resolvedCitySlug}-${attraction.originalName || attraction.name}`
  const isAdded = hasItem(sourceId)

  const handleAdd = () => {
    addItem({
      sourceId,
      type: 'attraction',
      citySlug: resolvedCitySlug,
      cityName: resolvedCityName,
      title: attraction.name,
      subtitle: attraction.location,
      priceEstimate: attraction.priceValue ?? 0,
      duration: attraction.duration || '2 hrs',
      image: attraction.image,
      notes: attraction.priceLabel,
    })
  }

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-52 overflow-hidden bg-italy-beige">
        <SmartImage
          src={attraction.image}
          alt={attraction.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {showCityBadge && resolvedCityName && (
            <Link
              to={`/cities/${resolvedCitySlug}`}
              className="px-2.5 py-1 rounded-full bg-italy-green text-white text-xs font-semibold hover:bg-italy-green-dark transition-colors"
            >
              {resolvedCityName}
            </Link>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
            {attraction.category}
          </span>
        </div>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-xs font-semibold">
          <Ticket className="w-3.5 h-3.5 text-[#E7DCC8]" />
          {attraction.priceLabel}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl font-semibold text-italy-ink mb-1.5">
          {attraction.name}
        </h3>
        <div className="flex items-start gap-1.5 text-xs text-italy-muted mb-3">
          <MapPin className="w-3.5 h-3.5 text-italy-red shrink-0 mt-0.5" />
          <span>{attraction.location}</span>
        </div>

        <p className="text-sm text-italy-muted leading-relaxed mb-4">
          {attraction.description}
        </p>

        {attraction.historicalFact && (
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setShowFact((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-italy-green hover:text-italy-green-dark transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              {showFact ? t('cards.hideHistoricalFact') : t('cards.historicalFact')}
            </button>
            {showFact && (
              <p className="mt-2 p-3 rounded-2xl bg-italy-beige/80 text-xs text-italy-ink/85 leading-relaxed border border-italy-sand/60 animate-fade-in">
                {attraction.historicalFact}
              </p>
            )}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-italy-sand/60 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isAdded
                ? 'bg-italy-green-light text-italy-green border border-italy-green/25'
                : 'bg-italy-green text-white hover:bg-italy-green-dark'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {isAdded ? t('cards.inPlanner') : t('cards.addToPlanner')}
          </button>

          {attraction.officialUrl && (
            <a
              href={attraction.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-italy-ink/75 hover:text-italy-red transition-colors"
            >
              {t('common.officialSite')}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
