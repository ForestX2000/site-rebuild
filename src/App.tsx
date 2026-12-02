import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { ProjectPage } from './pages/ProjectPage'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { CustomCursor } from './components/CustomCursor'
import { EasterEggs } from './components/EasterEggs'
import { MobileMenu } from './components/MobileMenu'

export default function App() {
  const [isInverted, setIsInverted] = useState(false)
  const [nyanTrigger, setNyanTrigger] = useState(false)
  const [fishTrigger, setFishTrigger] = useState(false)

  const toggleInvert = () => {
    setIsInverted(!isInverted)
    document.documentElement.classList.toggle('inverted')
  }

  // Konami Code
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'
    ]
    let index = 0
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === konamiCode[index]) {
        index++
        if (index === konamiCode.length) {
          document.body.classList.toggle('hacked-mode')
          index = 0
        }
      } else {
        index = 0
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Пасхалки
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setNyanTrigger(true)
        setTimeout(() => setNyanTrigger(false), 5000)
      }
      if (Math.random() < 0.2) {
        setFishTrigger(true)
        setTimeout(() => setFishTrigger(false), 5000)
      }
    }, 12000)
    return () => clearInterval(interval)
  }, [])

  return (
    <BrowserRouter>
      <CustomCursor />
      <EasterEggs 
        nyanTrigger={nyanTrigger}
        fishTrigger={fishTrigger}
        onNyanEnd={() => setNyanTrigger(false)}
        onFishEnd={() => setFishTrigger(false)}
      />
      
      {/* ДЕСКТОПНЫЙ ХЕДЕР: виден только на md и выше (скрыт на мобилках) */}
      <header className="hidden md:flex fixed top-4 right-4 z-[70] items-center gap-4">
        <button 
          onClick={toggleInvert}
          className="magnetic-target cursor-none text-sm border border-[var(--color-ink)]/30 px-3 py-1.5 hover:text-[var(--color-neon-cyan)] transition-colors bg-[var(--color-bg)]/80 backdrop-blur-md uppercase tracking-wider"
        >
          [ INVERT ]
        </button>
        <div className="magnetic-target">
          <LanguageSwitcher />
        </div>
      </header>

      {/* МОБИЛЬНОЕ МЕНЮ: видно только на экранах меньше md */}
      <div className="md:hidden">
        <MobileMenu toggleInvert={toggleInvert} />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  )
}