import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  ru: { 
    translation: { 
      hero: { greeting: '> инициализация профиля...' },
      easter: {
        samurai: 'ПРОСНИСЬ, САМУРАЙ',
        samurai_sub: 'У НАС ЕСТЬ ГОРОД, КОТОРЫЙ НУЖНО СЖЕЧЬ.',
      }
    } 
  },
  en: { 
    translation: { 
      hero: { greeting: '> initializing profile...' },
      easter: {
        samurai: 'WAKE UP, SAMURAI',
        samurai_sub: 'WE HAVE A CITY TO BURN.',
      }
    } 
  },
  ja: { 
    translation: { 
      hero: { greeting: '> プロフィールを初期化中...' },
      easter: {
        samurai: '起きろ、侍',
        samurai_sub: '燃やすべき街がある。',
      }
    } 
  },
  nl: { 
    translation: { 
      hero: { greeting: '> profiel initialiseren...' },
      easter: {
        samurai: 'WORD WAKKER, SAMOERAI',
        samurai_sub: 'WE HEBBEN EEN STAD OM TE VERBRANDEN.',
      }
    } 
  },
  zh: { 
    translation: { 
      hero: { greeting: '> 正在初始化个人资料...' },
      easter: {
        samurai: '醒醒，武士',
        samurai_sub: '我们有一座城市要烧毁。',
      }
    } 
  },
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