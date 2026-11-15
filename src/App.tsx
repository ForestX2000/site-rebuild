import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { ProjectPage } from './pages/ProjectPage'
import { LanguageSwitcher } from './components/LanguageSwitcher'

export default function App() {
  const [isInverted, setIsInverted] = useState(false)

  const toggleInvert = () => {
    setIsInverted(!isInverted)
    document.documentElement.classList.toggle('inverted')
  }

  return (
    <BrowserRouter>
      <header className="fixed top-2 right-2 sm:top-4 sm:right-4 z-[70] flex flex-col items-end sm:flex-row sm:items-center gap-2 sm:gap-4">
        <button 
          onClick={toggleInvert}
          className="text-[10px] sm:text-xs border border-[var(--color-ink)]/30 px-2 py-1 hover:text-[var(--color-neon-cyan)] transition-colors bg-[var(--color-bg)]/80 backdrop-blur-sm"
        >
          [ INVERT ]
        </button>
        <LanguageSwitcher />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  )
}