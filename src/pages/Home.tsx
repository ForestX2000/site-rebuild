import { BootScreen } from '../components/BootScreen'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Stack } from '../sections/Stack'
import { Projects } from '../sections/Projects'
import { Certificates } from '../sections/Certificates'
import { Contacts } from '../sections/Contacts'
import { Console } from '../components/Console'
import { Reveal } from '../components/Reveal'

export function Home() {
  return (
    <main className="scanlines bg-hex-dark min-h-screen relative">
      {/* Экран загрузки */}
      <BootScreen />

      {/* Основной контент начинается ниже */}
      <div id="hero-section">
        <Hero />
      </div>
      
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