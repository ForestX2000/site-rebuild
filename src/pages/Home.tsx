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

export function Home() {
  return (
    <main className="scanlines bg-hex-dark min-h-screen relative overflow-hidden"> 
      <div className="absolute top-[20%] left-[5%] text-[var(--color-neon-cyan)]/20 font-mono text-[10px] hud-float pointer-events-none hidden md:block">
        <div>[SYS_CHECK]</div>
          <div>MEM: 0x8F2A</div>
          </div>
          <div className="absolute top-[60%] right-[5%] text-[var(--color-neon-red)]/20 font-mono text-[10px] hud-float pointer-events-none hidden md:block" style={{ animationDelay: '-3s' }}>
          <div>[ACCESS_LOG]</div>
        <div>STATUS: OK</div>
      </div>
      <BootScreen />

      <div id="hero-section">
        <Hero />
      </div>

      {/* Бегущая строка между секциями */}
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