import {
  Calendar,
  Compass,
  Landmark,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import { usePlanner } from '../context/PlannerContext'
import { getCityBySlug } from '../data/cities'
import { getLocalizedCities, getLocalizedCityBySlug } from '../utils/localize'

function addDays(dateStr, offset, locale) {
  const d = new Date(`${dateStr}T12:00:00`)
  if (Number.isNaN(d.getTime())) return ''
  d.setDate(d.getDate() + offset)
  return d.toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

const TYPE_STYLES = {
  attraction: { color: 'bg-italy-green-light text-italy-green', icon: Landmark },
  restaurant: { color: 'bg-italy-red-light text-italy-red', icon: Utensils },
  activity: { color: 'bg-[#F4ECDC] text-[#8A5A12]', icon: Compass },
  custom: { color: 'bg-italy-beige text-italy-ink', icon: Sparkles },
}

export default function TravelPlannerPage() {
  const { t, i18n } = useTranslation()
  const [searchParams] = useSearchParams()
  const {
    planner,
    updateSettings,
    addItem,
    removeItem,
    moveItemToDay,
    updateItemNotes,
    replaceItems,
    clearItems,
  } = usePlanner()

  const [pickTab, setPickTab] = useState('attractions')
  const [targetDay, setTargetDay] = useState(1)
  const [customTitle, setCustomTitle] = useState('')
  const [customCost, setCustomCost] = useState('')

  useEffect(() => {
    const cityParam = searchParams.get('city')
    if (cityParam && getCityBySlug(cityParam) && cityParam !== planner.citySlug) {
      updateSettings({ citySlug: cityParam })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const cities = useMemo(() => getLocalizedCities(i18n.language), [i18n.language])
  const selectedCity = useMemo(
    () => getLocalizedCityBySlug(planner.citySlug, i18n.language) || cities[0],
    [planner.citySlug, i18n.language, cities]
  )
  const safeTargetDay = Math.min(targetDay, planner.days)

  const dayNumbers = useMemo(
    () => Array.from({ length: planner.days }, (_, i) => i + 1),
    [planner.days]
  )

  const handleAutoBuild = () => {
    const newItems = []
    const ats = selectedCity.attractions
    const rests = selectedCity.restaurants
    const acts = selectedCity.activities

    for (let d = 1; d <= planner.days; d++) {
      const a1 = ats[(d - 1) * 2 % ats.length]
      const a2 = ats[((d - 1) * 2 + 1) % ats.length]
      const r1 = rests[(d - 1) % rests.length]
      const act1 = acts[(d - 1) % acts.length]

      if (a1 && (d - 1) * 2 < ats.length) {
        newItems.push({
          id: `auto-a1-${d}-${Date.now()}`,
          sourceId: a1.sourceKey || `attraction-${selectedCity.slug}-${a1.originalName || a1.name}`,
          day: d,
          type: 'attraction',
          citySlug: selectedCity.slug,
          cityName: selectedCity.name,
          title: a1.name,
          subtitle: a1.location,
          priceEstimate: a1.priceValue ?? 0,
          duration: a1.duration || '2 hrs',
          image: a1.image,
          notes: a1.priceLabel,
        })
      }
      if (r1) {
        newItems.push({
          id: `auto-r-${d}-${Date.now()}`,
          sourceId: r1.sourceKey || `restaurant-${selectedCity.slug}-${r1.originalName || r1.name}`,
          day: d,
          type: 'restaurant',
          citySlug: selectedCity.slug,
          cityName: selectedCity.name,
          title: r1.name,
          subtitle: `${r1.cuisine} • ${r1.location}`,
          priceEstimate: r1.avgMealPrice ?? 25,
          duration: '1.5 hrs',
          image: r1.image,
          notes: r1.mustTry ? `${t('cards.mustTry')} ${r1.mustTry}` : r1.priceCategory,
        })
      }
      if (a2 && (d - 1) * 2 + 1 < ats.length) {
        newItems.push({
          id: `auto-a2-${d}-${Date.now()}`,
          sourceId: a2.sourceKey || `attraction-${selectedCity.slug}-${a2.originalName || a2.name}`,
          day: d,
          type: 'attraction',
          citySlug: selectedCity.slug,
          cityName: selectedCity.name,
          title: a2.name,
          subtitle: a2.location,
          priceEstimate: a2.priceValue ?? 0,
          duration: a2.duration || '1.5 hrs',
          image: a2.image,
          notes: a2.priceLabel,
        })
      } else if (act1) {
        newItems.push({
          id: `auto-act-${d}-${Date.now()}`,
          sourceId: act1.sourceKey || `activity-${selectedCity.slug}-${act1.originalName || act1.name}`,
          day: d,
          type: 'activity',
          citySlug: selectedCity.slug,
          cityName: selectedCity.name,
          title: act1.name,
          subtitle: `${act1.category} • ${act1.duration}`,
          priceEstimate: act1.priceValue ?? 0,
          duration: act1.duration || '2–3 hrs',
          image: act1.image,
          notes: act1.costLabel,
        })
      }
    }

    replaceItems(newItems, { citySlug: selectedCity.slug })
  }

  const handleAddCustom = (e) => {
    e.preventDefault()
    if (!customTitle.trim()) return
    addItem(
      {
        type: 'custom',
        citySlug: selectedCity.slug,
        cityName: selectedCity.name,
        title: customTitle.trim(),
        subtitle: t('planner.customSubtitle'),
        priceEstimate: Number(customCost) || 0,
        duration: '',
        image: selectedCity.heroImage,
        notes: '',
      },
      safeTargetDay
    )
    setCustomTitle('')
    setCustomCost('')
  }

  const estimatedDailyAccommodation = selectedCity.dailyBudget[planner.budgetTier]?.accommodation ?? 120
  const estimatedDailyTransport = selectedCity.dailyBudget[planner.budgetTier]?.transportation ?? 12
  const itemsCostPerPerson = planner.items.reduce((sum, i) => sum + (Number(i.priceEstimate) || 0), 0)
  const stayTransportPerPerson =
    (estimatedDailyAccommodation + estimatedDailyTransport) * planner.days
  const totalPerPerson = itemsCostPerPerson + stayTransportPerPerson
  const totalGroup = totalPerPerson * planner.travelers

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-green text-white py-14 sm:py-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7DCC8] mb-3">
              <Calendar className="w-4 h-4" />
              {t('planner.eyebrow')}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-3">
              {t('planner.title')}
            </h1>
            <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              {t('planner.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleAutoBuild}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-italy-green hover:bg-italy-beige text-sm font-semibold transition-colors cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              {t('planner.autoBuild', { city: selectedCity.name })}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {t('planner.print')}
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-6 border border-italy-sand shadow-sm mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 print-full">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-italy-muted mb-1.5">
              {t('planner.destinationCity')}
            </label>
            <select
              value={planner.citySlug}
              onChange={(e) => updateSettings({ citySlug: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm font-semibold text-italy-ink outline-none focus:border-italy-green cursor-pointer"
            >
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.region})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-italy-muted mb-1.5">
              {t('planner.startDate')}
            </label>
            <input
              type="date"
              value={planner.startDate}
              onChange={(e) => updateSettings({ startDate: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm font-medium text-italy-ink outline-none focus:border-italy-green"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-italy-muted mb-1.5">
              {t('planner.numDays')}
            </label>
            <input
              type="number"
              min={1}
              max={14}
              value={planner.days}
              onChange={(e) => updateSettings({ days: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm font-semibold text-italy-ink outline-none focus:border-italy-green"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-italy-muted mb-1.5">
              {t('planner.travelers')}
            </label>
            <div className="relative">
              <Users className="w-4 h-4 text-italy-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min={1}
                max={12}
                value={planner.travelers}
                onChange={(e) =>
                  updateSettings({ travelers: Math.max(1, Math.min(12, Number(e.target.value) || 1)) })
                }
                className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm font-semibold text-italy-ink outline-none focus:border-italy-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-italy-muted mb-1.5">
              {t('planner.budgetStyle')}
            </label>
            <select
              value={planner.budgetTier}
              onChange={(e) => updateSettings({ budgetTier: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm font-semibold text-italy-ink outline-none focus:border-italy-green cursor-pointer"
            >
              <option value="budget">{t('planner.tierBudget')}</option>
              <option value="standard">{t('planner.tierStandard')}</option>
              <option value="luxury">{t('planner.tierLuxury')}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Picker */}
          <div className="lg:col-span-5 space-y-5 no-print">
            <div className="bg-white rounded-3xl border border-italy-sand shadow-sm overflow-hidden">
              <div className="p-5 bg-italy-beige/60 border-b border-italy-sand/70">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h2 className="font-serif text-xl font-semibold text-italy-ink">
                    {t('planner.addFrom', { city: selectedCity.name })}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-italy-muted font-medium">{t('planner.toLabel')}</span>
                    <select
                      value={safeTargetDay}
                      onChange={(e) => setTargetDay(Number(e.target.value))}
                      aria-label={t('planner.targetDayAria')}
                      className="px-2.5 py-1 rounded-full bg-white border border-italy-sand font-semibold text-italy-ink cursor-pointer"
                    >
                      {dayNumbers.map((d) => (
                        <option key={d} value={d}>
                          {t('planner.dayHeading', { day: d })}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-full border border-italy-sand">
                  {['attractions', 'restaurants', 'activities'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPickTab(id)}
                      className={`py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        pickTab === id
                          ? 'bg-italy-green text-white'
                          : 'text-italy-muted hover:text-italy-ink'
                      }`}
                    >
                      {t(`planner.tabs.${id}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 space-y-2.5 max-h-[470px] overflow-y-auto">
                {pickTab === 'attractions' &&
                  selectedCity.attractions.map((a) => (
                    <div
                      key={a.name}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-italy-cream/70 border border-italy-sand/60"
                    >
                      <SmartImage
                        src={a.image}
                        alt={a.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-italy-ink truncate">{a.name}</div>
                        <div className="text-xs text-italy-muted truncate">
                          {a.priceLabel} • {a.duration}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addItem(
                            {
                              sourceId: a.sourceKey || `attraction-${selectedCity.slug}-${a.originalName || a.name}`,
                              type: 'attraction',
                              citySlug: selectedCity.slug,
                              cityName: selectedCity.name,
                              title: a.name,
                              subtitle: a.location,
                              priceEstimate: a.priceValue ?? 0,
                              duration: a.duration,
                              image: a.image,
                              notes: a.priceLabel,
                            },
                            safeTargetDay
                          )
                        }
                        className="w-9 h-9 rounded-full bg-italy-green text-white hover:bg-italy-green-dark flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={t('planner.addItemAria', { title: a.name })}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                {pickTab === 'restaurants' &&
                  selectedCity.restaurants.map((r) => (
                    <div
                      key={r.name}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-italy-cream/70 border border-italy-sand/60"
                    >
                      <SmartImage
                        src={r.image}
                        alt={r.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-italy-ink truncate">{r.name}</div>
                        <div className="text-xs text-italy-muted truncate">
                          {r.cuisine} • {r.priceCategory} (~€{r.avgMealPrice})
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addItem(
                            {
                              sourceId: r.sourceKey || `restaurant-${selectedCity.slug}-${r.originalName || r.name}`,
                              type: 'restaurant',
                              citySlug: selectedCity.slug,
                              cityName: selectedCity.name,
                              title: r.name,
                              subtitle: `${r.cuisine} • ${r.location}`,
                              priceEstimate: r.avgMealPrice ?? 25,
                              duration: '1.5 hrs',
                              image: r.image,
                              notes: r.mustTry ? `${t('cards.mustTry')} ${r.mustTry}` : '',
                            },
                            safeTargetDay
                          )
                        }
                        className="w-9 h-9 rounded-full bg-italy-red text-white hover:bg-italy-red-dark flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={t('planner.addItemAria', { title: r.name })}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                {pickTab === 'activities' &&
                  selectedCity.activities.map((act) => (
                    <div
                      key={act.name}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-italy-cream/70 border border-italy-sand/60"
                    >
                      <SmartImage
                        src={act.image}
                        alt={act.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-italy-ink truncate">{act.name}</div>
                        <div className="text-xs text-italy-muted truncate">
                          {act.costLabel} • {act.duration}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addItem(
                            {
                              sourceId: act.sourceKey || `activity-${selectedCity.slug}-${act.originalName || act.name}`,
                              type: 'activity',
                              citySlug: selectedCity.slug,
                              cityName: selectedCity.name,
                              title: act.name,
                              subtitle: `${act.category} • ${act.duration}`,
                              priceEstimate: act.priceValue ?? 0,
                              duration: act.duration,
                              image: act.image,
                              notes: act.costLabel,
                            },
                            safeTargetDay
                          )
                        }
                        className="w-9 h-9 rounded-full bg-italy-gold text-white hover:opacity-90 flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={t('planner.addItemAria', { title: act.name })}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            <form
              onSubmit={handleAddCustom}
              className="bg-white rounded-3xl p-5 border border-italy-sand shadow-sm space-y-3"
            >
              <h3 className="font-serif text-lg font-semibold text-italy-ink">
                {t('planner.customTitle', { day: safeTargetDay })}
              </h3>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={t('planner.customPlaceholder')}
                className="w-full px-4 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green"
              />
              <div className="flex gap-2.5">
                <input
                  type="number"
                  min={0}
                  value={customCost}
                  onChange={(e) => setCustomCost(e.target.value)}
                  placeholder={t('planner.customCostPlaceholder')}
                  className="flex-1 px-4 py-2.5 rounded-2xl bg-italy-cream border border-italy-sand text-sm outline-none focus:border-italy-green"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-italy-ink text-white hover:bg-italy-green text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t('planner.addBtn')}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: Itinerary */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-italy-ink text-white rounded-3xl p-6 shadow-md grid grid-cols-1 sm:grid-cols-3 gap-4 print-full">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#E7DCC8] font-semibold flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5" />
                  {t('planner.estTotalPerPerson')}
                </div>
                <div className="font-serif text-3xl font-bold mt-1">
                  €{Math.round(totalPerPerson).toLocaleString()}
                </div>
                <div className="text-[11px] text-white/65 mt-0.5">{t('planner.includesNote')}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#E7DCC8] font-semibold">
                  {t('planner.groupTotal', { count: planner.travelers })}
                </div>
                <div className="font-serif text-3xl font-bold mt-1">
                  €{Math.round(totalGroup).toLocaleString()}
                </div>
                <div className="text-[11px] text-white/65 mt-0.5">
                  {t('planner.tierEstimate', {
                    tier: t(`budget.tiers.${planner.budgetTier}.label`).toLowerCase(),
                  })}
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 no-print">
                <span className="text-xs text-white/80 font-medium">
                  {t('common.stopCount', { count: planner.items.length })}
                </span>
                {planner.items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearItems}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-300 hover:text-red-200 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t('planner.clearItinerary')}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {dayNumbers.map((day) => {
                const dayItems = planner.items.filter((i) => i.day === day)
                const dayCost = dayItems.reduce((s, i) => s + (Number(i.priceEstimate) || 0), 0)
                const formattedDate = addDays(planner.startDate, day - 1, i18n.language)

                return (
                  <div
                    key={day}
                    className="bg-white rounded-3xl border border-italy-sand shadow-xs overflow-hidden print-full"
                  >
                    <div className="px-6 py-4 bg-italy-beige/65 border-b border-italy-sand/70 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-italy-red">
                          {t('planner.dayHeading', { day })}{' '}
                          {formattedDate ? `• ${formattedDate}` : ''}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-italy-ink">
                          {dayItems.length === 0
                            ? t('planner.openDay')
                            : t('planner.stopsCount', { count: dayItems.length })}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white border border-italy-sand text-xs font-semibold text-italy-ink">
                        {t('planner.activitiesMealsCost', { cost: Math.round(dayCost) })}
                      </span>
                    </div>

                    <div className="p-5">
                      {dayItems.length === 0 ? (
                        <div className="py-6 text-center text-sm text-italy-muted border-2 border-dashed border-italy-sand/80 rounded-2xl">
                          {t('planner.emptyDay', { day })}{' '}
                          <button
                            type="button"
                            onClick={handleAutoBuild}
                            className="text-italy-green font-semibold hover:underline cursor-pointer"
                          >
                            {t('planner.autoBuildShort')}
                          </button>
                          .
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {dayItems.map((item) => {
                            const style = TYPE_STYLES[item.type] || TYPE_STYLES.custom
                            const Icon = style.icon
                            return (
                              <div
                                key={item.id}
                                className="flex flex-col sm:flex-row sm:items-start gap-3.5 p-3.5 rounded-2xl bg-italy-cream/60 border border-italy-sand/70"
                              >
                                <SmartImage
                                  src={item.image}
                                  alt={item.title}
                                  className="w-full sm:w-20 h-32 sm:h-20 rounded-xl object-cover shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <span
                                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${style.color}`}
                                    >
                                      <Icon className="w-3 h-3" />
                                      {t(`planner.types.${item.type}`)}
                                    </span>
                                    {item.cityName && (
                                      <span className="text-[11px] font-semibold text-italy-muted">
                                        {item.cityName}
                                      </span>
                                    )}
                                    {item.priceEstimate > 0 && (
                                      <span className="text-[11px] font-semibold text-italy-ink ml-auto">
                                        {t('common.est')} ~€{item.priceEstimate}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="font-serif text-lg font-semibold text-italy-ink leading-snug">
                                    {item.title}
                                  </h4>
                                  {item.subtitle && (
                                    <p className="text-xs text-italy-muted mb-2">{item.subtitle}</p>
                                  )}

                                  <div className="flex flex-wrap items-center gap-2 no-print">
                                    <input
                                      type="text"
                                      value={item.notes}
                                      onChange={(e) => updateItemNotes(item.id, e.target.value)}
                                      placeholder={t('planner.notePlaceholder')}
                                      className="flex-1 min-w-[160px] px-3 py-1 rounded-full bg-white border border-italy-sand text-xs outline-none focus:border-italy-green"
                                    />
                                    <select
                                      value={item.day}
                                      onChange={(e) => moveItemToDay(item.id, Number(e.target.value))}
                                      aria-label={t('planner.moveAria', { title: item.title })}
                                      className="px-2.5 py-1 rounded-full bg-white border border-italy-sand text-xs font-semibold cursor-pointer"
                                    >
                                      {dayNumbers.map((n) => (
                                        <option key={n} value={n}>
                                          {t('planner.dayHeading', { day: n })}
                                        </option>
                                      ))}
                                    </select>
                                    <button
                                      type="button"
                                      onClick={() => removeItem(item.id)}
                                      aria-label={t('planner.removeAria', { title: item.title })}
                                      className="p-1.5 rounded-full text-italy-red hover:bg-italy-red-light transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="text-xs text-italy-muted text-center">{t('planner.footerNote')}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
