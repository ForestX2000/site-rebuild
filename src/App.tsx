import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { ProjectPage } from './pages/ProjectPage'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { CustomCursor } from './components/CustomCursor'

export default function App() {
  const [isInverted, setIsInverted] = useState(false)

  const toggleInvert = () => {
    setIsInverted(!isInverted)
    document.documentElement.classList.toggle('inverted')
  }

  // --- KONAMI CODE ---
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 
      'ArrowDown', 'ArrowDown', 
      'ArrowLeft', 'ArrowRight', 
      'ArrowLeft', 'ArrowRight', 
      'b', 'a'
    ]
    let index = 0
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Приводим к нижнему регистру для надежности (на случай Caps Lock)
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

  return (
    <BrowserRouter>
      <CustomCursor />
      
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