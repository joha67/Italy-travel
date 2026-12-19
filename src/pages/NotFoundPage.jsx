import { ArrowLeft, Compass } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-3xl bg-italy-green-light text-italy-green flex items-center justify-center mx-auto mb-6">
        <Compass className="w-8 h-8" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-italy-red mb-2">
        {t('notFound.badge')}
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-italy-ink mb-4">
        {t('notFound.title')}
      </h1>
      <p className="text-base text-italy-muted mb-8">{t('notFound.desc')}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-italy-green text-white hover:bg-italy-green-dark text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('notFound.backHome')}
        </Link>
        <Link
          to="/cities"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-italy-sand bg-white hover:border-italy-green text-sm font-semibold transition-colors"
        >
          {t('notFound.browseCities')}
        </Link>
      </div>
    </div>
  )
}
