export function Stack() {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'Python', level: 80 },
    { name: 'PostgreSQL', level: 70 },
    { name: 'Docker', level: 60 },
  ]

  return (
    <section className="px-6 py-16 max-w-4xl mx-auto">
      <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-8 flex items-center gap-4">
        <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">技術</span>
        / Stack
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {skills.map((s, i) => (
          <div key={i} className="border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/50 p-4 hover:border-[var(--color-neon-cyan)]/60 transition-colors group relative overflow-hidden">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-[var(--color-ink)] group-hover:text-[var(--color-neon-cyan)] transition-colors">{s.name}</span>
              <span className="text-xs text-[var(--color-neon-cyan)]/50">{s.level}%</span>
            </div>
            <div className="h-1 w-full bg-[var(--color-ink)]/10">
              <div 
                className="h-full bg-[var(--color-neon-cyan)]/70 group-hover:bg-[var(--color-neon-cyan)] transition-all duration-500"
                style={{ width: `${s.level}%` }}
              />
            </div>
            {/* Декор при наведении */}
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[var(--color-neon-cyan)] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[var(--color-neon-cyan)] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </section>
  )
}