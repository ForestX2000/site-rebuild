import { useEffect, useState } from 'react'
import { Terminal } from './Terminal'

export function BootScreen() {
  const [booted, setBooted] = useState(false)

  const getBootLines = () => {
    const now = new Date()
    const hour = now.getHours()
    let greeting = '> system online.'
    if (hour >= 5 && hour < 12) greeting = '> ohayo gozaimasu. (Good morning)'
    else if (hour >= 12 && hour < 18) greeting = '> konnichiwa. (Good afternoon)'
    else greeting = '> konbanwa. (Good evening)'

    const userAgent = navigator.userAgent
    let os = 'Unknown OS'
    if (userAgent.indexOf('Win') !== -1) os = 'Windows'
    if (userAgent.indexOf('Mac') !== -1) os = 'macOS'
    if (userAgent.indexOf('Linux') !== -1) os = 'Linux'
    if (userAgent.indexOf('Android') !== -1) os = 'Android'
    if (userAgent.indexOf('like Mac') !== -1) os = 'iOS'

    const lang = navigator.language || 'en-US'
    const res = `${window.screen.width}x${window.screen.height}`

    return [
      '> INITIALIZING SECURE CONNECTION...',
      '> ACCESS GRANTED.',
      greeting,
      `> OS detected: ${os}`,
      `> Language: ${lang}`,
      `> Resolution: ${res}`,
      '> PROFILE LOADED SUCCESSFULLY.',
    ]
  }

  const handleEnter = () => {
    const nextSection = document.getElementById('hero-section')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

    return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden p-4 sm:p-6">
      
      {/* Декор по краям (скрываем на мобилках, чтобы не перекрывал текст) */}
      <div className="hidden md:flex absolute top-6 left-6 text-[var(--color-neon-cyan)]/40 text-xs font-mono flex-col gap-1 pointer-events-none">
        <span>SYS.ONLINE</span>
        <span>NET: SECURE</span>
        <span>IP: HIDDEN</span>
      </div>
      <div className="hidden md:flex absolute bottom-6 right-6 text-[var(--color-neon-red)]/40 text-xs font-mono flex-col gap-1 text-right pointer-events-none">
        <span>LAT: 35.6895 N</span>
        <span>LON: 139.6917 E</span>
        <span>NODE: TOKYO-01</span>
      </div>

      {/* Основной контейнер с терминалом */}
      <div className="relative z-10 w-full max-w-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
        
        {/* Вывеска (скрыта на мобилках) */}
        <div className="hidden sm:block shrink-0">
          <div className="vertical-jp text-[var(--color-neon-red)] text-3xl opacity-80 select-none text-glow-red">
            開発者
          </div>
        </div>

        {/* Терминал */}
        <div className="flex-1 w-full">
          <Terminal 
            lines={getBootLines()} 
            onComplete={() => setBooted(true)} 
          />
          
          {booted && (
            <button
              onClick={handleEnter}
              className="mt-8 w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-red)] px-8 py-3 text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition-all animate-pulse font-bold tracking-widest"
            >
              [ ENTER SYSTEM ]
            </button>
          )}
        </div>
      </div>
    </section>
  )
}