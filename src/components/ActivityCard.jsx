import { Check, Clock, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePlanner } from '../context/PlannerContext'
import SmartImage from './SmartImage'

export default function ActivityCard({ activity, cityName, citySlug, showCityBadge = false }) {
  const { t } = useTranslation()
  const { addItem, hasItem } = usePlanner()
  const resolvedCitySlug = citySlug || activity.citySlug
  const resolvedCityName = cityName || activity.cityName
  const sourceId =
    activity.sourceId ||
    activity.sourceKey ||
    `activity-${resolvedCitySlug}-${activity.originalName || activity.name}`
  const isAdded = hasItem(sourceId)

  const handleAdd = () => {
    addItem({
      sourceId,
      type: 'activity',
      citySlug: resolvedCitySlug,
      cityName: resolvedCityName,
      title: activity.name,
      subtitle: `${activity.category} • ${activity.duration || ''}`,
      priceEstimate: activity.priceValue ?? 0,
      duration: activity.duration || '2-3 hrs',
      image: activity.image,
      notes: activity.costLabel,
    })
  }

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden bg-italy-beige">
        <SmartImage
          src={activity.image}
          alt={activity.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {showCityBadge && resolvedCityName && (
            <span className="px-2.5 py-1 rounded-full bg-italy-green text-white text-xs font-semibold">
              {resolvedCityName}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-semibold">
            {activity.category}
          </span>
        </div>
        {activity.duration && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-xs font-medium">
            <Clock className="w-3 h-3 text-[#E7DCC8]" />
            {activity.duration}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl font-semibold text-italy-ink mb-2">
          {activity.name}
        </h3>
        <p className="text-sm text-italy-muted leading-relaxed mb-4">
          {activity.description}
        </p>

        <div className="mt-auto pt-4 border-t border-italy-sand/60 flex items-center justify-between gap-2">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-italy-muted">
              {t('cards.approxCost')}
            </span>
            <span className="text-sm font-bold text-italy-ink">{activity.costLabel}</span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isAdded
                ? 'bg-italy-green-light text-italy-green border border-italy-green/25'
                : 'bg-italy-red text-white hover:bg-italy-red-dark'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {isAdded ? t('cards.inPlanner') : t('cards.addActivity')}
          </button>
        </div>
      </div>
    </article>
  )
}
