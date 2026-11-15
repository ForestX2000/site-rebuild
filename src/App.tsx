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
      <header className="fixed top-4 right-4 z-[70] flex gap-4 items-center">
        <button 
          onClick={toggleInvert}
          className="text-xs border border-[var(--color-ink)]/30 px-2 py-1 hover:text-[var(--color-neon-cyan)] transition-colors"
        >
          [ INVERT ]
        </button>
        <LanguageSwitcher />
      </header>

      {/* Вот тут теперь нормальный роутинг */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  )
}