import { VerticalBanner } from '../components/VerticalBanner'
import { scrollToSection } from '../utils/scrollToSection'

export function Hero() {
  return (
    <section className="min-h-screen flex items-center relative px-6">
      <VerticalBanner text="開発者" />
      <div className="ml-8">
        <h1 
          className="glitch text-4xl md:text-6xl font-bold tracking-tighter"
          data-text="Forest"
        >
          Forest
        </h1>
        <p className="text-[var(--color-neon-cyan)] mt-4 tracking-widest text-sm md:text-base">
          // student / developer / problem solver
        </p>
        
        <div className="mt-8 flex gap-4">
            <button
                onClick={() => scrollToSection('projects')}
                className="border border-[var(--color-neon-cyan)] px-6 py-2 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-[var(--color-bg)] transition"
                >
                [ projects ]
            </button>
            <button
                onClick={() => scrollToSection('contacts')}
                className="border border-[var(--color-neon-cyan)] px-6 py-2 text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-[var(--color-bg)] transition"
                >
                [ contacts ]
            </button>
        </div>
      </div>
    </section>
  )
}