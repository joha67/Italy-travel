import { Check, MapPin, Plus, Utensils } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { usePlanner } from '../context/PlannerContext'
import SmartImage from './SmartImage'

export default function RestaurantCard({
  restaurant,
  cityName,
  citySlug,
  showCityBadge = false,
}) {
  const { t } = useTranslation()
  const { addItem, hasItem } = usePlanner()
  const resolvedCitySlug = citySlug || restaurant.citySlug
  const resolvedCityName = cityName || restaurant.cityName
  const sourceId =
    restaurant.sourceId ||
    restaurant.sourceKey ||
    `restaurant-${resolvedCitySlug}-${restaurant.originalName || restaurant.name}`
  const isAdded = hasItem(sourceId)

  const handleAdd = () => {
    addItem({
      sourceId,
      type: 'restaurant',
      citySlug: resolvedCitySlug,
      cityName: resolvedCityName,
      title: restaurant.name,
      subtitle: `${restaurant.cuisine} • ${restaurant.location}`,
      priceEstimate: restaurant.avgMealPrice ?? 25,
      duration: '1.5 hrs',
      image: restaurant.image,
      notes: restaurant.mustTry ? `${t('cards.mustTry')} ${restaurant.mustTry}` : restaurant.priceCategory,
    })
  }

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden bg-italy-beige">
        <SmartImage
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {showCityBadge && resolvedCityName && (
            <Link
              to={`/cities/${resolvedCitySlug}`}
              className="px-2.5 py-1 rounded-full bg-italy-green text-white text-xs font-semibold hover:bg-italy-green-dark"
            >
              {resolvedCityName}
            </Link>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
            {restaurant.cuisine}
          </span>
        </div>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-italy-red text-white text-xs font-bold shadow-sm">
          {restaurant.priceCategory}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl font-semibold text-italy-ink mb-1">
          {restaurant.name}
        </h3>
        <div className="flex items-start gap-1.5 text-xs text-italy-muted mb-3">
          <MapPin className="w-3.5 h-3.5 text-italy-red shrink-0 mt-0.5" />
          <span>{restaurant.location}</span>
        </div>

        <p className="text-sm text-italy-muted leading-relaxed mb-3">
          {restaurant.description}
        </p>

        {restaurant.mustTry && (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-italy-ink bg-italy-beige/80 border border-italy-sand/60 px-3 py-1.5 rounded-xl mb-4 self-start">
            <Utensils className="w-3.5 h-3.5 text-italy-red shrink-0" />
            <span>
              {t('cards.mustTry')} <strong>{restaurant.mustTry}</strong>
            </span>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-italy-sand/60 flex items-center justify-between gap-2">
          <span className="text-xs text-italy-muted">
            {t('cards.estPerPerson', { price: restaurant.avgMealPrice ?? 25 })}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isAdded
                ? 'bg-italy-green-light text-italy-green border border-italy-green/25'
                : 'bg-italy-ink text-white hover:bg-italy-green'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {isAdded ? t('cards.saved') : t('cards.addMeal')}
          </button>
        </div>
      </div>
    </article>
  )
}
