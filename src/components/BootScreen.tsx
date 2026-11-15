import { useState } from 'react'
import { Terminal } from './Terminal'
import { HudPanel } from './HudPanel'

export function BootScreen() {
  const [booted, setBooted] = useState(false)

  const getBootLines = () => {
    const now = new Date()
    const hour = now.getHours()
    let greeting = '> system online.'
    if (hour >= 5 && hour < 12) {
      greeting = '> ohayo gozaimasu. (Good morning)'
    } else if (hour >= 12 && hour < 18) {
      greeting = '> konnichiwa. (Good afternoon)'
    } else if (hour >= 18 && hour < 23) {
      greeting = '> konbanwa. (Good evening)'
    } else {
      greeting = '> oyasumi nasai. (Good night)'
    }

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
      
      {/* Боковые HUD-панели (заполняют пустоту) */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-2 text-[var(--color-neon-cyan)]/30 font-mono text-[10px] uppercase tracking-widest pointer-events-none">
        <div>[SYS_CHECK]</div>
        <div>[MEM_ALLOC]</div>
        <div>[NET_PING]</div>
        <div>[DATA_STREAM]</div>
        <div className="w-16 h-[1px] bg-[var(--color-neon-cyan)]/30 my-2"></div>
        <div className="w-8 h-[1px] bg-[var(--color-neon-cyan)]/30"></div>
      </div>

      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-2 text-[var(--color-neon-red)]/30 font-mono text-[10px] uppercase tracking-widest text-right pointer-events-none">
        <div>00:00:00:00</div>
        <div>SECURE_BOOT</div>
        <div>AES_256</div>
        <div>NODE_01</div>
        <div className="w-16 h-[1px] bg-[var(--color-neon-red)]/30 my-2 ml-auto"></div>
        <div className="w-8 h-[1px] bg-[var(--color-neon-red)]/30 ml-auto"></div>
      </div>

      {/* Декор по краям */}
      <div className="absolute top-6 left-6 text-[var(--color-neon-cyan)]/50 text-[10px] font-mono flex flex-col gap-1 pointer-events-none">
        <span>SYS.ONLINE</span>
        <span>NET: SECURE</span>
      </div>
      <div className="absolute bottom-6 right-6 text-[var(--color-neon-red)]/50 text-[10px] font-mono flex flex-col gap-1 text-right pointer-events-none">
        <span>LAT: 35.6895 N</span>
        <span>LON: 139.6917 E</span>
      </div>

      {/* Основной контейнер с терминалом */}
      <div className="relative z-10 w-full max-w-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/80 backdrop-blur-sm p-6 sm:p-8 hud-corner">
        
        {/* Вывеска */}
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
              className="mt-8 w-full sm:w-auto whitespace-nowrap border border-[var(--color-neon-red)] px-8 py-3 text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition-all font-bold tracking-widest"
            >
              [ ENTER SYSTEM ]
            </button>
          )}
        </div>
      </div>
    </section>
  )
}