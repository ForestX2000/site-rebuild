import { useState, useEffect } from 'react'
import { fetchWithCache } from '../utils/cache'

type GithubStats = {
  totalRepos: number
  totalStars: number
  languages: { name: string; bytes: number; percent: number }[]
}

export function Stack() {
  const [stats, setStats] = useState<GithubStats | null>(null)
  const [loading, setLoading] = useState(true)
  
  // Два независимых состояния для наведения
  const [hoveredLegend, setHoveredLegend] = useState<number | null>(null)
  const [hoveredChart, setHoveredChart] = useState<number | null>(null)

  useEffect(() => {
    fetchWithCache<GithubStats>(
        `https://github-stack-proxy.romanrnd2008228.workers.dev/?t=${Date.now()}`,
      'stack_stats_v4'
    )
      .then(data => {
        setStats(data)
        setLoading(false)
      })
      .catch(err => {
        console.error("Ошибка загрузки статистики:", err)
        setLoading(false)
      })
  }, [])

  const COLORS = [
    'var(--color-neon-cyan)', 'var(--color-neon-red)', '#00ff00', '#ff00ff', '#ffff00', '#ff8800'
  ]

  const renderPieChart = () => {
    if (!stats) return null
    
    let currentOffset = 0
    const radius = 70
    const circumference = 2 * Math.PI * radius

    // Активный индекс — либо наведение на график, либо на легенду
    const activeIndex = hoveredChart !== null ? hoveredChart : hoveredLegend

        return (
      <svg viewBox="0 0 200 200" className="w-full max-w-[250px] mx-auto transform -rotate-90">
        <circle cx="100" cy="100" r={radius} fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="20" />
        
        {stats.languages.slice(0, 6).map((lang, i) => {
          const strokeDasharray = `${(lang.percent / 100) * circumference} ${circumference}`
          const strokeDashoffset = -((currentOffset / 100) * circumference)
          currentOffset += lang.percent

          const isHovered = activeIndex === i
          const isAnyHovered = activeIndex !== null
          
          return (
            <circle
              key={lang.name}
              cx="100" cy="100" r={radius}
              fill="transparent"
              stroke={COLORS[i % COLORS.length]}
              strokeWidth={isHovered ? 26 : 20}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300 ease-out cursor-pointer"
              style={{ 
                filter: `drop-shadow(0 0 4px ${COLORS[i % COLORS.length]})`,
                opacity: isAnyHovered && !isHovered ? 0.3 : 1,
                pointerEvents: 'stroke', // <-- ВАЖНО: реагирует только на видимую линию
              }}
              onMouseEnter={() => setHoveredChart(i)}
              onMouseLeave={() => setHoveredChart(null)}
            />
          )
        })}
      </svg>
    )
  }

  return (
    <section className="px-6 py-24 max-w-5xl mx-auto relative overflow-hidden">
      <div className="hidden lg:block absolute right-4 top-10 vertical-jp text-[var(--color-neon-red)]/20 text-3xl font-bold">技術</div>
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[25vw] font-jp whitespace-nowrap">技術</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8 border-b border-[var(--color-neon-cyan)]/30 pb-4">
          <h2 className="text-3xl font-jp text-[var(--color-neon-cyan)] flex items-center gap-4">
            <span className="bg-[var(--color-neon-cyan)]/10 px-3 py-1 text-xl">技術</span> / Stack
          </h2>
        </div>

        {loading ? (
          <div className="font-mono text-[var(--color-neon-cyan)] animate-pulse text-lg">{'>'} ESTABLISHING_CONNECTION...</div>
        ) : stats ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="border border-[var(--color-neon-cyan)]/30 bg-[var(--color-bg-soft)]/80 p-6 hud-corner">
                <h3 className="text-[var(--color-ink)]/50 font-mono text-xs mb-2 tracking-widest">TOTAL_REPOSITORIES</h3>
                <div className="text-5xl font-mono text-[var(--color-neon-cyan)] font-bold text-glow-cyan">{stats.totalRepos.toString().padStart(2, '0')}</div>
              </div>
              <div className="border border-[var(--color-neon-red)]/30 bg-[var(--color-bg-soft)]/80 p-6 hud-corner">
                <h3 className="text-[var(--color-ink)]/50 font-mono text-xs mb-2 tracking-widest">TOTAL_STARS</h3>
                <div className="text-5xl font-mono text-[var(--color-neon-red)] font-bold text-glow-red">{stats.totalStars.toString().padStart(2, '0')}</div>
              </div>
            </div>

            <div className="lg:col-span-8 border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/50 p-6 hud-corner flex flex-col sm:flex-row items-center gap-8">
              
              {/* Диаграмма */}
              <div className="w-full sm:w-1/2 flex justify-center">
                {renderPieChart()}
              </div>

              {/* Легенда */}
              <div className="w-full sm:w-1/2 flex flex-col gap-3">
                <h3 className="text-[var(--color-neon-cyan)]/50 font-mono text-xs mb-2 border-b border-[var(--color-neon-cyan)]/20 pb-2">// LANGUAGE_BREAKDOWN</h3>
                                {stats.languages.slice(0, 6).map((lang, i) => {
                  // Определяем, активен ли этот язык (наведение на круг ИЛИ на текст)
                  const isActive = (hoveredLegend === i) || (hoveredChart === i)
                  const isAnyActive = hoveredLegend !== null || hoveredChart !== null

                  return (
                    <div 
                      key={lang.name} 
                      className={`flex items-center justify-between text-xs font-mono p-1 transition-all duration-300 cursor-pointer ${
                        isActive ? 'bg-[var(--color-ink)]/10 border-l-2 pl-2' : 'border-l-2 border-transparent'
                      } ${isAnyActive && !isActive ? 'opacity-40' : 'opacity-100'}`}
                      style={{ borderLeftColor: isActive ? COLORS[i % COLORS.length] : 'transparent' }}
                      onMouseEnter={() => setHoveredLegend(i)}
                      onMouseLeave={() => setHoveredLegend(null)}
                    >
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 transition-transform duration-300" 
                          style={{ 
                            backgroundColor: COLORS[i % COLORS.length], 
                            boxShadow: `0 0 5px ${COLORS[i % COLORS.length]}`,
                            transform: isActive ? 'scale(1.3)' : 'scale(1)'
                          }} 
                        />
                        <span className={`transition-colors ${isActive ? 'text-[var(--color-neon-cyan)]' : 'text-[var(--color-ink)]'}`}>
                          {lang.name.toUpperCase()}
                        </span>
                      </div>
                      <span className={`transition-colors ${isActive ? 'text-[var(--color-neon-cyan)]' : 'text-[var(--color-ink)]/60'}`}>
                        {lang.percent}%
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="font-mono text-[var(--color-neon-red)] border border-[var(--color-neon-red)]/30 p-4 bg-[var(--color-neon-red)]/5">{'>'} ERROR: UPLINK_FAILED.</div>
        )}
      </div>
    </section>
  )
}