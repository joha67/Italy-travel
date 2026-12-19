import { Compass, ExternalLink, Heart, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { getLocalizedCities } from '../utils/localize'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const cities = getLocalizedCities(i18n.language)

  return (
    <footer className="bg-italy-ink text-[#F3EDE2] mt-20 no-print">
      <div className="h-1 w-full tricolor-bar" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-italy-green text-white">
                <Compass className="w-5 h-5" />
              </span>
              <span className="font-serif text-2xl font-bold text-white">
                {t('meta.brandName')}
              </span>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              {t('footer.desc')}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#E7DCC8]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{t('footer.badge')}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              {t('footer.exploreTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/explore" className="hover:text-white transition-colors">{t('footer.exploreMap')}</Link></li>
              <li><Link to="/cities" className="hover:text-white transition-colors">{t('footer.allCities')}</Link></li>
              <li><Link to="/attractions" className="hover:text-white transition-colors">{t('nav.attractions')}</Link></li>
              <li><Link to="/food" className="hover:text-white transition-colors">{t('footer.foodDining')}</Link></li>
              <li><Link to="/hotels" className="hover:text-white transition-colors">{t('footer.hotelsStays')}</Link></li>
              <li><Link to="/planner" className="hover:text-white transition-colors">{t('nav.planner')}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t('nav.about')}</Link></li>
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              {t('footer.popularCitiesTitle')}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
              {cities.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/cities/${city.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Resources */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-4">
              {t('footer.resourcesTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="https://www.italia.it/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {t('footer.italiaIt')}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.trenitalia.com/en.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {t('footer.trenitalia')}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.italotreno.it/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {t('footer.italo')}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://cultura.gov.it/domenicalmuseo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {t('footer.stateMuseums')}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p className="text-center sm:text-left leading-relaxed max-w-2xl">
            {t('footer.disclaimer')}
          </p>
          <p className="inline-flex items-center gap-1 shrink-0">
            {t('footer.craftedBefore')} <Heart className="w-3.5 h-3.5 text-italy-red fill-italy-red" /> {t('footer.craftedAfter')}
          </p>
        </div>
      </div>
    </footer>
  )
}
