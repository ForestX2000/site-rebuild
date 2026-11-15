export function Projects() {
  const projects = [
    { title: 'Hackathon App', desc: 'Проект для хакатона', stack: ['React', 'Node.js'] },
    { title: 'Cyber Portfolio', desc: 'Личный сайт визитка', stack: ['Vite', 'TS'] },
  ]

  return (
    <section id="projects" className="px-6 py-24 max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">作品</span>
      </div>

      <div className="relative z-10">
        <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-8 flex items-center gap-4">
          <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">作品</span>
          / Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div 
              key={i} 
              className="magnetic-target clip-corner cursor-none transition-all duration-300 hover:-translate-y-1"
            >
              <div className="clip-corner-inner p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl text-[var(--color-ink)]">{p.title}</h3>
                  <span className="text-[10px] text-[var(--color-neon-cyan)]/50 font-mono">PROJ_0{i+1}</span>
                </div>
                <p className="text-[var(--color-ink)]/60 text-sm mt-2">{p.desc}</p>
                <div className="flex gap-2 mt-4">
                  {p.stack.map(s => (
                    <span key={s} className="text-[10px] border border-[var(--color-neon-cyan)]/30 px-2 py-0.5 text-[var(--color-neon-cyan)]/70">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}