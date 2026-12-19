import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ru from './locales/ru.json'

const LANG_STORAGE_KEY = 'discover-italy-lang'

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'ru') return saved
  } catch {
    // Ignore storage access issues
  }
  return 'en'
}

const initialLng = getInitialLanguage()

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

function syncDocumentMetadata(lng) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng
    document.title = i18n.t('meta.title', { lng })
  }
}

syncDocumentMetadata(initialLng)

i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lng)
  } catch {
    // Ignore storage access issues
  }
  syncDocumentMetadata(lng)
})

export default i18n
