import { GithubRepos } from '../components/GithubRepos'

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24 max-w-5xl mx-auto relative overflow-hidden">
      
      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[25vw] font-jp whitespace-nowrap">作品</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8 border-b border-[var(--color-neon-cyan)]/30 pb-4">
          <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] flex items-center gap-4">
            <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">作品</span>
            / Projects
          </h2>
          <span className="hidden sm:block text-[10px] font-mono text-[var(--color-neon-cyan)]/40">
            // MANUAL_ENTRIES_ENCRYPTED
          </span>
        </div>

        {/* ЗАШИФРОВАННЫЙ БАННЕР МАНУАЛЬНЫХ ПРОЕКТОВ */}
        <div className="relative w-full h-[350px] border border-[var(--color-neon-red)]/40 bg-[var(--color-bg-soft)]/50 hud-corner overflow-hidden group mb-16">
          
          {/* Анимированный фон */}
          <div className="absolute inset-0 bg-hex-dark opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent opacity-80" />
          
          {/* Сканирующая линия */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[var(--color-neon-red)] shadow-[0_0_15px_var(--color-neon-red)] animate-scan" />

          {/* Центральный текст */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 border-2 border-[var(--color-neon-red)]/50 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <span className="text-2xl text-[var(--color-neon-red)] font-mono font-bold">!</span>
            </div>
            
            <h3 className="text-3xl md:text-5xl font-bold text-[var(--color-ink)] tracking-tighter mb-4">
              ACCESS_DENIED
            </h3>
            
            <p className="text-[var(--color-neon-red)] font-mono text-xs md:text-sm tracking-widest mb-8">
              [ MANUAL_PROJECTS_ENCRYPTED: CLEARANCE_LEVEL_REQUIRED ]
            </p>

            <div className="flex gap-4">
              <button className="border border-[var(--color-neon-red)] px-6 py-2 text-[var(--color-neon-red)] font-mono text-sm hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition cursor-none">
                [ DECRYPT FILES ]
              </button>
            </div>
          </div>

          {/* Декоративные элементы */}
          <div className="absolute top-4 left-4 text-[10px] font-mono text-[var(--color-neon-red)]/40">
            SYS_ID: 0x7F4A<br/>
            ENC: AES-256
          </div>
          <div className="absolute bottom-4 right-4 text-[10px] font-mono text-[var(--color-neon-red)]/40 text-right">
            STATUS: LOCKED<br/>
            THREAT_LVL: CRITICAL
          </div>
        </div>

        {/* РЕПОЗИТОРИИ (оставляем как было) */}
        <GithubRepos />
      </div>
    </section>
  )
}