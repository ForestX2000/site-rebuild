import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { ProjectPage } from './pages/ProjectPage'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { CustomCursor } from './components/CustomCursor'
import { EasterEggs } from './components/EasterEggs'
import { DebugPanel } from './components/DebugPanel'

export default function App() {
  const [isInverted, setIsInverted] = useState(false)

  // Состояния для пасхалок
  const [nyanTrigger, setNyanTrigger] = useState(false)
  const [fishTrigger, setFishTrigger] = useState(false)
  const [samuraiTrigger, setSamuraiTrigger] = useState(false)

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

  // Функции для дебага
  const triggerNyan = () => {
    setNyanTrigger(true)
    setTimeout(() => setNyanTrigger(false), 5000)
  }
  const triggerFish = () => {
    setFishTrigger(true)
    setTimeout(() => setFishTrigger(false), 5000)
  }
  const triggerSamurai = () => {
    setSamuraiTrigger(true)
    setTimeout(() => setSamuraiTrigger(false), 5000)
  }

  return (
    <BrowserRouter>
      <CustomCursor />
      
      <EasterEggs 
        nyanTrigger={nyanTrigger}
        fishTrigger={fishTrigger}
        samuraiTrigger={samuraiTrigger}
        onNyanEnd={() => setNyanTrigger(false)}
        onFishEnd={() => setFishTrigger(false)}
        onSamuraiEnd={() => setSamuraiTrigger(false)}
      />
      
      <DebugPanel 
        onTriggerNyan={triggerNyan}
        onTriggerFish={triggerFish}
        onTriggerSamurai={triggerSamurai}
      />
      
      <header className="fixed top-2 right-2 sm:top-4 sm:right-4 z-[70] flex flex-col items-end sm:flex-row sm:items-center gap-2 sm:gap-4">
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

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  )
}