import { Calculator, Crown, Info, Minus, Plus, Users, Wallet } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

const TIER_ICONS = {
  budget: Wallet,
  standard: Calculator,
  luxury: Crown,
}

const CATEGORY_COLORS = {
  accommodation: 'bg-italy-green',
  food: 'bg-italy-red',
  transportation: 'bg-[#2E6F8E]',
  attractions: 'bg-italy-gold',
  activities: 'bg-[#6E567E]',
  shopping: 'bg-[#8B6B4A]',
}

const CATEGORY_KEYS = [
  'accommodation',
  'food',
  'transportation',
  'attractions',
  'activities',
  'shopping',
]

export default function BudgetCalculator({ city }) {
  const { t } = useTranslation()
  const [tier, setTier] = useState('standard')
  const [days, setDays] = useState(() => {
    const match = city.recommendedDays?.match(/(\d+)/)
    return match ? Number(match[1]) + 1 : 3
  })
  const [travelers, setTravelers] = useState(2)
  const [enabledCategories, setEnabledCategories] = useState({
    accommodation: true,
    food: true,
    transportation: true,
    attractions: true,
    activities: true,
    shopping: true,
  })

  const daily = useMemo(
    () =>
      city.dailyBudget?.[tier] || {
        accommodation: 110,
        food: 55,
        transportation: 15,
        attractions: 25,
        activities: 30,
        shopping: 20,
      },
    [city.dailyBudget, tier]
  )

  const toggleCategory = (key) => {
    setEnabledCategories((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const breakdown = useMemo(() => {
    const items = CATEGORY_KEYS.map((key) => {
      const perDay = enabledCategories[key] ? daily[key] ?? 0 : 0
      const perPerson = perDay * days
      return {
        key,
        color: CATEGORY_COLORS[key],
        enabled: enabledCategories[key],
        perDay,
        perPerson,
      }
    })
    const totalPerDay = items.reduce((sum, i) => sum + i.perDay, 0)
    const totalPerPerson = totalPerDay * days
    const totalGroup = totalPerPerson * travelers
    return { items, totalPerDay, totalPerPerson, totalGroup }
  }, [daily, days, travelers, enabledCategories])

  return (
    <div className="bg-white rounded-3xl border border-italy-sand shadow-sm overflow-hidden">
      <div className="p-6 sm:p-8 bg-italy-beige/60 border-b border-italy-sand/70">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-italy-ink">
              {t('budget.title', { city: city.name })}
            </h3>
            <p className="text-sm text-italy-muted mt-1">{t('budget.subtitle')}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-italy-muted bg-white px-3 py-1.5 rounded-full border border-italy-sand self-start">
            <Info className="w-3.5 h-3.5 text-italy-gold" />
            {t('budget.badge')}
          </span>
        </div>

        {/* Tier Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
          {['budget', 'standard', 'luxury'].map((id) => {
            const Icon = TIER_ICONS[id]
            const active = tier === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTier(id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-italy-green text-white border-italy-green shadow-md'
                    : 'bg-white text-italy-ink border-italy-sand hover:border-italy-green/50'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-sm mb-1">
                  <Icon className={`w-4 h-4 ${active ? 'text-[#E7DCC8]' : 'text-italy-green'}`} />
                  {t(`budget.tiers.${id}.label`)}
                </div>
                <p className={`text-xs leading-relaxed ${active ? 'text-white/80' : 'text-italy-muted'}`}>
                  {t(`budget.tiers.${id}.desc`)}
                </p>
              </button>
            )
          })}
        </div>

        {/* Days & Travelers Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
          <div className="bg-white rounded-2xl border border-italy-sand p-4 flex items-center justify-between">
            <div>
              <span className="block text-xs uppercase tracking-wider text-italy-muted font-semibold">
                {t('budget.duration')}
              </span>
              <span className="font-serif text-xl font-bold text-italy-ink">
                {t('common.dayCount', { count: days })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDays((d) => Math.max(1, d - 1))}
                aria-label={t('budget.decreaseDays')}
                className="w-9 h-9 rounded-full border border-italy-sand flex items-center justify-center hover:bg-italy-beige cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDays((d) => Math.min(21, d + 1))}
                aria-label={t('budget.increaseDays')}
                className="w-9 h-9 rounded-full border border-italy-sand flex items-center justify-center hover:bg-italy-beige cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-italy-sand p-4 flex items-center justify-between">
            <div>
              <span className="block text-xs uppercase tracking-wider text-italy-muted font-semibold">
                {t('budget.travelers')}
              </span>
              <span className="font-serif text-xl font-bold text-italy-ink inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-italy-green" />
                {t('common.personCount', { count: travelers })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                aria-label={t('budget.decreaseTravelers')}
                className="w-9 h-9 rounded-full border border-italy-sand flex items-center justify-center hover:bg-italy-beige cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                aria-label={t('budget.increaseTravelers')}
                className="w-9 h-9 rounded-full border border-italy-sand flex items-center justify-center hover:bg-italy-beige cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown + Total */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          {breakdown.totalPerPerson > 0 && (
            <div className="flex h-3.5 w-full rounded-full overflow-hidden bg-italy-beige mb-5">
              {breakdown.items.map((item) =>
                item.perPerson > 0 ? (
                  <div
                    key={item.key}
                    className={`${item.color} transition-all duration-300`}
                    style={{
                      width: `${(item.perPerson / breakdown.totalPerPerson) * 100}%`,
                    }}
                    title={`${t(`budget.categories.${item.key}`)}: €${item.perPerson}`}
                  />
                ) : null
              )}
            </div>
          )}

          {breakdown.items.map((item) => {
            const pct =
              breakdown.totalPerPerson > 0
                ? Math.round((item.perPerson / breakdown.totalPerPerson) * 100)
                : 0
            return (
              <label
                key={item.key}
                className={`flex items-center justify-between gap-4 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  item.enabled
                    ? 'bg-italy-cream/60 border-italy-sand/80'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={() => toggleCategory(item.key)}
                    className="w-4 h-4 accent-italy-green rounded cursor-pointer shrink-0"
                  />
                  <span className={`w-3 h-3 rounded-full shrink-0 ${item.color}`} />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-italy-ink truncate">
                      {t(`budget.categories.${item.key}`)}
                    </div>
                    <div className="text-xs text-italy-muted">
                      {t('budget.perDayShort', { amount: daily[item.key] ?? 0 })}{' '}
                      {item.enabled && `• ${t('budget.pctOfTotal', { pct })}`}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-serif text-lg font-bold text-italy-ink">
                    €{item.perPerson.toLocaleString()}
                  </span>
                  <span className="block text-[10px] text-italy-muted uppercase">
                    {t('common.perPerson')}
                  </span>
                </div>
              </label>
            )
          })}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5 bg-italy-ink text-white rounded-3xl p-6 sm:p-7 shadow-lg">
          <p className="text-xs uppercase tracking-[0.2em] text-[#E7DCC8] font-semibold mb-2">
            {t('budget.totalPerPerson')}
          </p>
          <div className="font-serif text-4xl sm:text-5xl font-bold mb-2">
            €{breakdown.totalPerPerson.toLocaleString()}
          </div>
          <p className="text-sm text-white/75 mb-6">
            {t('budget.summaryLine', {
              daily: `€${breakdown.totalPerDay.toLocaleString()}`,
              city: city.name,
              days: t('common.dayCount', { count: days }),
              tier: t(`budget.tiers.${tier}.label`).toLowerCase(),
            })}
          </p>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 mb-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/80">
                {t('budget.groupTotal', {
                  travelers: t('common.travelerCount', { count: travelers }),
                })}
              </span>
              <span className="font-serif text-2xl font-bold text-[#E7DCC8]">
                €{breakdown.totalGroup.toLocaleString()}
              </span>
            </div>
          </div>

          <p className="text-xs text-white/60 leading-relaxed">{t('budget.disclaimer')}</p>
        </div>
      </div>
    </div>
  )
}
