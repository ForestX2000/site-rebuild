export function Stack() {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'Python', level: 60 },
    { name: 'PostgreSQL', level: 70 },
    { name: 'Docker', level: 50 },
  ]

  return (
    <section className="px-6 py-24 max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Вертикальная вывеска */}
      <div className="hidden lg:block absolute right-0 top-10 vertical-jp text-[var(--color-neon-red)]/20 text-2xl">
        技術
      </div>

      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">技術</span>
      </div>

      <div className="relative z-10">
        <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-8 flex items-center gap-4">
          <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">技術</span>
          / Stack
        </h2>

        {/* Простая сетка скиллов вместо сканера */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map(s => (
            <div key={s.name} className="border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/50 p-4">
              <div className="flex justify-between text-xs mb-2 font-mono">
                <span className="text-[var(--color-ink)]">{s.name}</span>
                <span className="text-[var(--color-neon-cyan)]">{s.level}%</span>
              </div>
              <div className="w-full bg-[var(--color-bg)] h-1.5 border border-[var(--color-ink)]/20">
                <div 
                  className="bg-[var(--color-neon-cyan)] h-full shadow-[0_0_8px_var(--color-neon-cyan)]" 
                  style={{ width: `${s.level}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}