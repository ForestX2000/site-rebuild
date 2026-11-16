import { BootScreen } from '../components/BootScreen'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Stack } from '../sections/Stack'
import { Projects } from '../sections/Projects'
import { Certificates } from '../sections/Certificates'
import { Contacts } from '../sections/Contacts'
import { Console } from '../components/Console'
import { Reveal } from '../components/Reveal'
import { Ticker } from '../components/Ticker'
import { PongGame } from '../components/PongGame'
import { SlidingPuzzle } from '../components/SlidingPuzzle'

export function Home() {
  return (
    <main className="scanlines bg-hex-dark min-h-screen relative overflow-hidden">
      {/* 1. Экран загрузки */}
      <BootScreen />

      {/* 2. Игровая зона (между Gateway и Forest) */}
      <section className="py-24 px-6 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl font-jp text-[var(--color-neon-cyan)]">
            <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">娯楽</span> / ARCADE_SYSTEM
          </h2>
          <p className="text-[var(--color-ink)]/50 font-mono text-xs mt-2">SELECT GAME MODE</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          <div>
            <PongGame />
          </div>
          <div>
            <SlidingPuzzle />
          </div>
        </div>
      </section>

      {/* 3. Основной контент (Hero и остальное) */}
      <div id="hero-section">
        <Hero />
      </div>

      <Ticker />
      
      <Reveal><About /></Reveal>
      <Reveal><Stack /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Certificates /></Reveal>
      <Reveal><Contacts /></Reveal>
      
      <section className="px-6 py-16 max-w-2xl mx-auto">
        <Console />
      </section>
    </main>
  )
}