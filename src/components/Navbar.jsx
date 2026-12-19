import { Compass, Menu, Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { usePlanner } from '../context/PlannerContext'
import LanguageSwitcher from './LanguageSwitcher'

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.explore', to: '/explore' },
  { key: 'nav.cities', to: '/cities' },
  { key: 'nav.attractions', to: '/attractions' },
  { key: 'nav.food', to: '/food' },
  { key: 'nav.hotels', to: '/hotels' },
  { key: 'nav.planner', to: '/planner' },
  { key: 'nav.about', to: '/about' },
]

export default function Navbar({ onOpenSearch }) {
  const { t } = useTranslation()
  const [mobileMenuPath, setMobileMenuPath] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { planner } = usePlanner()
  const mobileOpen = mobileMenuPath === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-italy-sand/70'
          : 'bg-italy-cream/92 backdrop-blur-md border-b border-italy-sand/50'
      }`}
    >
      <div className="h-[3px] w-full tricolor-bar" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-italy-green text-white shadow-sm group-hover:bg-italy-red transition-colors">
              <Compass className="w-5 h-5" />
            </span>
            <div className="leading-none">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-italy-ink block whitespace-nowrap">
                {t('meta.brandName')}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-italy-muted font-semibold block">
                {t('meta.brandSubtitle')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-italy-green bg-italy-green-light font-semibold'
                      : 'text-italy-ink/80 hover:text-italy-green hover:bg-italy-beige/80'
                  }`
                }
              >
                {t(link.key)}
                {link.to === '/planner' && planner.items.length > 0 && (
                  <span className="ml-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-italy-red text-white text-[10px] font-bold">
                    {planner.items.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Top Right Corner Actions: Search + Language Switcher + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-italy-sand text-italy-muted hover:text-italy-ink hover:border-italy-green/50 transition-all text-sm cursor-pointer shadow-xs"
              aria-label={t('nav.searchAria')}
            >
              <Search className="w-4 h-4 text-italy-green" />
              <span className="hidden 2xl:inline text-xs font-medium">{t('nav.searchShort')}</span>
            </button>

            {/* Language Switcher — Top Right Corner on every page */}
            <LanguageSwitcher variant="header" />

            <button
              type="button"
              onClick={() => setMobileMenuPath((curr) => (curr === pathname ? null : pathname))}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-italy-sand text-italy-ink hover:bg-italy-beige transition-colors cursor-pointer"
              aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-italy-sand/70 shadow-lg animate-fade-in">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-italy-green text-white font-semibold'
                        : 'text-italy-ink hover:bg-italy-beige'
                    }`
                  }
                >
                  <span>{t(link.key)}</span>
                  {link.to === '/planner' && planner.items.length > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-italy-red text-white text-[11px] font-bold">
                      {planner.items.length}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Accessible language switcher inside mobile navigation menu */}
            <LanguageSwitcher variant="menu" />
          </nav>
        </div>
      )}
    </header>
  )
}
