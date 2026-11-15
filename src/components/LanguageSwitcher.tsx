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
    <div className="flex flex-wrap gap-2 text-sm bg-[var(--color-bg)]/80 backdrop-blur-md p-1.5 border border-[var(--color-ink)]/20">
      {LANGS.map(l => (
        <button
          key={l.code}
          onClick={() => i18n.changeLanguage(l.code)}
          className={`px-3 py-1.5 border transition-colors ${
            i18n.language.startsWith(l.code)
              ? 'border-[var(--color-neon-red)] text-[var(--color-neon-red)] bg-[var(--color-neon-red)]/10'
              : 'border-[var(--color-ink)]/30 text-[var(--color-ink)]/60 hover:text-[var(--color-ink)]'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}