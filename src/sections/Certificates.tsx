import { useState } from 'react'
import { certificates } from '../data/certificates'
import type { Certificate } from '../data/certificates'
import { Modal } from '../components/Modal' // Используем нашу модалку

export function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null)

  return (
    <section id="certs" className="px-6 py-24 max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Вертикальная вывеска справа */}
      <div className="hidden lg:block absolute right-0 top-10 vertical-jp text-[var(--color-neon-red)]/20 text-2xl">
        認定
      </div>

      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">認定</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] flex items-center gap-4">
            <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">認定</span>
            / Certificates
          </h2>
          <span className="hidden sm:block text-[10px] font-mono text-[var(--color-neon-cyan)]/40">
            VERIFIED_RECORDS // SECURE
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {certificates.map((cert) => (
            <div 
              key={cert.id} 
              onClick={() => setSelected(cert)}
              className="magnetic-target clip-corner cursor-none transition-all duration-300 hover:-translate-y-1 block group"
            >
              <div className="clip-corner-inner p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--color-bg-soft)]">
                <div>
                  <h3 className="text-lg text-[var(--color-ink)] group-hover:text-[var(--color-neon-cyan)] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-[var(--color-ink)]/60 text-sm mt-1">{cert.hackathon}</p>
                </div>
                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
                  <span className="text-[var(--color-neon-cyan)]/70">DATE: {cert.date}</span>
                  <span className="text-[var(--color-neon-cyan)]/40">ID: {cert.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Модалка для просмотра сертификата */}
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div className="text-[var(--color-ink)]">
            <h2 className="text-2xl text-[var(--color-neon-cyan)] mb-2">{selected.title}</h2>
            <p className="text-[var(--color-ink)]/60 text-sm mb-4">{selected.hackathon} • {selected.date}</p>
            
            {selected.image ? (
              <div className="border border-[var(--color-neon-cyan)]/30 p-1 bg-[var(--color-bg)]">
                <img 
                  src={selected.image} 
                  alt={selected.title} 
                  className="w-full h-auto object-contain max-h-[60vh]"
                />
              </div>
            ) : (
              <div className="w-full h-40 border border-[var(--color-neon-cyan)]/30 flex items-center justify-center text-[var(--color-ink)]/40 font-mono text-sm">
                [ NO IMAGE DATA ]
              </div>
            )}

            {selected.link && (
              <div className="mt-6 flex justify-end">
                <a 
                  href={selected.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[var(--color-neon-cyan)] font-mono text-sm hover:underline"
                >
                  [ OPEN EXTERNAL LINK ]
                </a>
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}