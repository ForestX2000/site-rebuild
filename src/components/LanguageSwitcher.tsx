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
    <div className="flex gap-2 text-xs">
      {LANGS.map(l => (
        <button
          key={l.code}
          onClick={() => i18n.changeLanguage(l.code)}
          className={`px-2 py-1 border ${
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