import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JA' },
  { code: 'nl', label: 'NL' },
  { code: 'zh', label: 'ZH' },
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  return (
    <div className="flex flex-wrap gap-1 sm:gap-2 text-[10px] sm:text-xs bg-[var(--color-bg)]/80 backdrop-blur-sm p-1 border border-[var(--color-ink)]/20">
      {LANGS.map(l => (
        <button
          key={l.code}
          onClick={() => i18n.changeLanguage(l.code)}
          className={`px-1.5 sm:px-2 py-0.5 sm:py-1 border ${
            i18n.language.startsWith(l.code)
              ? 'border-[var(--color-neon-red)] text-[var(--color-neon-red)]'
              : 'border-[var(--color-ink)]/30 text-[var(--color-ink)]/60'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}