import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JA' },
  { code: 'nl', label: 'NL' },
  { code: 'zh', label: 'ZH' },
]

export function MobileMenu({ toggleInvert }: { toggleInvert: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const { i18n } = useTranslation()

  return (
    <div className="fixed top-3 right-3 z-[70] flex flex-col items-end">
      
      {/* Кнопка-триггер (Бургер) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[var(--color-bg-soft)]/80 backdrop-blur-md border border-[var(--color-neon-cyan)]/50 text-[var(--color-neon-cyan)] w-10 h-10 flex items-center justify-center font-mono text-lg hover:bg-[var(--color-neon-cyan)]/20 transition-colors"
        style={{ clipPath: 'polygon(0 8px, 8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)' }}
      >
        {isOpen ? '×' : '≡'}
      </button>

      {/* Выпадающая панель */}
      {isOpen && (
        <div 
          className="mt-2 bg-[var(--color-bg-soft)]/95 backdrop-blur-md border border-[var(--color-neon-cyan)]/50 p-4 flex flex-col gap-4 shadow-[0_0_20px_rgba(0,229,255,0.2)] animate-fade-in"
          style={{ clipPath: 'polygon(0 10px, 10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)' }}
        >
          <button 
            onClick={() => {
              toggleInvert()
              setIsOpen(false) // Закрываем после нажатия
            }}
            className="magnetic-target cursor-none border border-[var(--color-neon-red)] text-[var(--color-neon-red)] text-xs font-mono px-4 py-2 hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition-colors uppercase tracking-widest"
          >
            [ INVERT ]
          </button>

          <div className="w-full h-[1px] bg-[var(--color-neon-cyan)]/20" />

          <div className="flex gap-2 flex-wrap max-w-[140px] justify-end">
            {LANGS.map(l => (
              <button
                key={l.code}
                onClick={() => {
                  i18n.changeLanguage(l.code)
                  setIsOpen(false)
                }}
                className={`text-xs font-mono px-2 py-1 border transition-colors ${
                  i18n.language.startsWith(l.code)
                    ? 'border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] bg-[var(--color-neon-cyan)]/10'
                    : 'border-[var(--color-ink)]/20 text-[var(--color-ink)]/60 hover:text-[var(--color-ink)]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}