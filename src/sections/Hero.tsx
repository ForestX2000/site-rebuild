import { VerticalBanner } from '../components/VerticalBanner'
import { scrollToSection } from '../utils/scrollToSection'
import { CorruptText } from '../components/CorruptText'

export function Hero() {
  return (
    <section className="py-24 relative px-4 sm:px-6 overflow-hidden">
      
      <div className="absolute inset-0 bg-hex-dark opacity-50 pointer-events-none" />

      <div className="max-w-6xl mx-auto flex items-center relative z-10">
        <div className="hidden sm:block shrink-0">
          <VerticalBanner text="森林" />
        </div>
        
        <div className="ml-0 sm:ml-12 w-full sm:w-auto">
          
          {/* HUD-панель без обработчика клика */}
          <div className="border border-[var(--color-neon-cyan)]/30 bg-[var(--color-bg-soft)]/60 backdrop-blur-sm p-8 hud-corner inline-block">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-[var(--color-ink)]">
              <CorruptText text="Forest" />
            </h1>
            <p className="text-[var(--color-neon-cyan)] mt-4 tracking-widest text-xs sm:text-sm md:text-base font-mono">
              // student / developer / problem solver
            </p>
          </div>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('projects')}
              className="cursor-cyan pulse-btn w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-cyan)] px-8 py-3 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-[var(--color-bg)] transition font-bold tracking-widest text-sm"
            >
              [ PROJECTS ]
            </button>
            <button
              onClick={() => scrollToSection('contacts')}
              className="w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-red)] px-8 py-3 text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition font-bold tracking-widest text-sm"
            >
              [ CONTACTS ]
            </button>
          </div>

          <div className="mt-12 font-mono text-[10px] text-[var(--color-ink)]/30 flex gap-6 hidden sm:flex">
            <span>ID: 0x7F4A</span>
            <span>LOC: UNKNOWN</span>
            <span>STATUS: ACTIVE</span>
            <span className="text-[var(--color-neon-cyan)]/50">SECURE_LINK_ESTABLISHED</span>
          </div>

        </div>
      </div>
    </section>
  )
}