import { useState } from 'react'
import { Modal } from '../components/Modal'
import { GithubRepos } from '../components/GithubRepos'

export function Projects() {
  const [selected, setSelected] = useState<null | { title: string, desc: string, stack: string[] }>(null)

  // Твои ручные проекты (оставляем как было)
  const projects = [
    { title: 'Hackathon App', desc: 'Приложение для хакатона. Задача — сделать трекер задач с геймификацией.', stack: ['React', 'Node.js', 'MongoDB'] },
    { title: 'Cyber Portfolio', desc: 'Этот сайт. Сделан на Vite + React + Tailwind. Киберпанк-эстетика.', stack: ['Vite', 'TS', 'Tailwind'] },
  ]

  return (
    <section id="projects" className="px-6 py-24 max-w-5xl mx-auto relative overflow-hidden">
      
      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">作品</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8 border-b border-[var(--color-neon-cyan)]/30 pb-4">
          <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] flex items-center gap-4">
            <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">作品</span>
            / Projects
          </h2>
          <span className="hidden sm:block text-[10px] font-mono text-[var(--color-neon-cyan)]/40">
            // MANUAL_ENTRIES_AND_GITHUB_SYNC
          </span>
        </div>
        
        {/* Ручные проекты */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div 
              key={i} 
              onClick={() => setSelected(p)}
              className="magnetic-target clip-corner cursor-none transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="clip-corner-inner p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl text-[var(--color-ink)] group-hover:text-[var(--color-neon-cyan)] transition-colors">{p.title}</h3>
                  <span className="text-[10px] text-[var(--color-neon-cyan)]/50 font-mono">MANUAL_0{i+1}</span>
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

        {/* Автоматические репозитории с GitHub */}
        <GithubRepos />

      </div>

      {/* Модалка для ручных проектов */}
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="text-[var(--color-ink)]">
            <h2 className="text-2xl text-[var(--color-neon-cyan)] mb-4">{selected.title}</h2>
            <p className="text-[var(--color-ink)]/80 mb-6">{selected.desc}</p>
            <div className="flex gap-2 mb-6">
              {selected.stack.map(s => (
                <span key={s} className="text-xs border border-[var(--color-neon-cyan)]/30 px-2 py-1">{s}</span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--color-neon-cyan)] hover:underline">[ GITHUB ]</a>
              <a href="#" className="text-[var(--color-neon-cyan)] hover:underline">[ DEMO ]</a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}