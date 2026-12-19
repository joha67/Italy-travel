import { ChevronDown, Compass, ExternalLink, Heart, ShieldCheck, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import { IMG } from '../data/images'
import { getLocalizedFaqs, getLocalizedTravelEssentials } from '../utils/localize'

const VALUE_ICONS = [ShieldCheck, Sparkles, Heart]

export default function AboutPage() {
  const { t, i18n } = useTranslation()
  const [openIdx, setOpenIdx] = useState(0)

  const essentials = useMemo(
    () => getLocalizedTravelEssentials(i18n.language),
    [i18n.language]
  )
  const faqs = useMemo(() => getLocalizedFaqs(i18n.language), [i18n.language])
  const values = t('about.values', { returnObjects: true })

  return (
    <div className="animate-fade-in">
      <section className="bg-italy-beige/80 border-b border-italy-sand/70 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-italy-red mb-3">
              <Compass className="w-4 h-4" />
              {t('about.eyebrow')}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-italy-ink mb-5 leading-tight">
              {t('about.title')}
            </h1>
            <p className="text-base sm:text-lg text-italy-muted leading-relaxed mb-6">
              {t('about.subtitle')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/cities"
                className="px-6 py-3 rounded-full bg-italy-green text-white hover:bg-italy-green-dark text-sm font-semibold transition-colors"
              >
                {t('about.exploreCities')}
              </Link>
              <Link
                to="/planner"
                className="px-6 py-3 rounded-full border border-italy-ink/20 hover:border-italy-green hover:text-italy-green text-sm font-semibold transition-colors"
              >
                {t('about.buildItinerary')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-italy-sand h-72 sm:h-96 bg-italy-beige">
              <SmartImage
                src={IMG.hero_tuscany}
                alt="Val d'Orcia, Tuscany"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.isArray(values) &&
            values.map((v, idx) => {
              const Icon = VALUE_ICONS[idx] || Sparkles
              return (
                <div key={v.title} className="bg-white rounded-3xl p-7 border border-italy-sand shadow-xs">
                  <span className="w-11 h-11 rounded-2xl bg-italy-green-light text-italy-green flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-italy-ink mb-2">
                    {v.title}
                  </h2>
                  <p className="text-sm text-italy-muted leading-relaxed">{v.text}</p>
                </div>
              )
            })}
        </div>
      </section>

      <section className="bg-italy-beige/60 border-y border-italy-sand/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-italy-ink mb-8">
            {t('about.tipsTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {essentials.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-5 border border-italy-sand/80">
                <h3 className="font-serif text-lg font-semibold text-italy-ink mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-italy-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-italy-ink text-center mb-8">
          {t('about.faqTitle')}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={faq.q}
                className="bg-white rounded-2xl border border-italy-sand shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-lg font-semibold text-italy-ink">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-italy-green shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-italy-muted leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-12 bg-italy-ink text-white rounded-3xl p-8 text-center">
          <h3 className="font-serif text-2xl font-semibold mb-2">{t('about.portalTitle')}</h3>
          <p className="text-sm text-white/75 mb-5 max-w-lg mx-auto">{t('about.portalDesc')}</p>
          <a
            href="https://www.italia.it/en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-italy-green hover:bg-[#23704D] text-white text-sm font-semibold transition-colors"
          >
            {t('about.portalBtn')}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  )
}
