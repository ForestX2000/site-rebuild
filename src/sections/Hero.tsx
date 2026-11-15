import { VerticalBanner } from '../components/VerticalBanner'
import { scrollToSection } from '../utils/scrollToSection'
import { CorruptText } from '../components/CorruptText'

export function Hero() {
  return (
    <section className="min-h-screen flex items-center relative px-4 sm:px-6">
      {/* Вывеска теперь скрыта на мобилках, чтобы не мешать */}
      <div className="hidden sm:block">
        <VerticalBanner text="開発者" />
      </div>
      
      {/* Отступ слева теперь адаптивный: 4 на мобилке, 8 на десктопе */}
      <div className="ml-0 sm:ml-8 w-full sm:w-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-[var(--color-ink)]">
          <CorruptText text="Forest" />
        </h1>
        <p className="text-[var(--color-neon-cyan)] mt-4 tracking-widest text-xs sm:text-sm md:text-base">
          // student / developer / problem solver
        </p>
        
        {/* Кнопки: колонка на мобилке, ряд на десктопе */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-cyan)] px-6 py-3 sm:py-2 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-[var(--color-bg)] transition font-bold"
          >
            [ projects ]
          </button>
          <button
            onClick={() => scrollToSection('contacts')}
            className="w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-red)] px-6 py-3 sm:py-2 text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition font-bold"
          >
            [ contacts ]
          </button>
        </div>
      </div>
    </section>
  )
}