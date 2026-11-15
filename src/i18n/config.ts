import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  ru: { translation: { hero: { greeting: '> инициализация профиля...' } } },
  en: { translation: { hero: { greeting: '> initializing profile...' } } },
  ja: { translation: { hero: { greeting: '> プロフィールを初期化中...' } } },
  nl: { translation: { hero: { greeting: '> profiel initialiseren...' } } },
  zh: { translation: { hero: { greeting: '> 正在初始化个人资料...' } } },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['ru', 'en', 'ja', 'nl', 'zh'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  })

export default i18n