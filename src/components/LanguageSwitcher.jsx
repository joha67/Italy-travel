import { Check, ChevronDown, Globe } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English', flag: '🇬🇧' },
  { code: 'ru', short: 'RU', label: 'Русский', flag: '🇷🇺' },
]

export default function LanguageSwitcher({ variant = 'header', onSelectComplete = null }) {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const currentCode = i18n.language?.startsWith('ru') ? 'ru' : 'en'
  const current = LANGUAGES.find((l) => l.code === currentCode) || LANGUAGES[0]

  useEffect(() => {
    if (variant !== 'header') return
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      window.removeEventListener('keydown', onKey)
    }
  }, [variant])

  const handleSelect = (code) => {
    i18n.changeLanguage(code)
    setOpen(false)
    if (onSelectComplete) onSelectComplete(code)
  }

  // Inline compact switcher for inside the mobile navigation drawer
  if (variant === 'menu') {
    return (
      <div className="pt-3 mt-2 border-t border-italy-sand/70">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-italy-muted px-2 mb-2">
          <Globe className="w-3.5 h-3.5 text-italy-green" />
          <span>{t('lang.label')}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {LANGUAGES.map((lang) => {
            const active = lang.code === currentCode
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-italy-green text-white border-italy-green'
                    : 'bg-italy-cream text-italy-ink border-italy-sand hover:bg-italy-beige'
                }`}
              >
                <span aria-hidden="true" className="text-base leading-none">
                  {lang.flag}
                </span>
                <span>{lang.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('lang.switchAria')}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-italy-sand text-italy-ink hover:border-italy-green/60 hover:bg-italy-cream transition-all text-xs font-bold cursor-pointer shadow-xs"
      >
        <Globe className="w-3.5 h-3.5 text-italy-green hidden sm:inline" />
        <span aria-hidden="true" className="text-sm leading-none">
          {current.flag}
        </span>
        <span>{current.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-italy-muted transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('lang.label')}
          className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-xl border border-italy-sand overflow-hidden z-[95] py-1.5 animate-scale-in"
        >
          {LANGUAGES.map((lang) => {
            const active = lang.code === currentCode
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(lang.code)}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-italy-green-light text-italy-green font-semibold'
                    : 'text-italy-ink hover:bg-italy-beige/70'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-base leading-none">
                    {lang.flag}
                  </span>
                  <span>{lang.label}</span>
                </span>
                {active && <Check className="w-4 h-4 text-italy-green shrink-0" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
