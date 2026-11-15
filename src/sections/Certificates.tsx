import { useState } from 'react'
import { Modal } from '../components/Modal'

export function Certificates() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null)

  const certs = [
    { id: '1', title: 'Hackathon Winner', org: 'CyberSec 2024', date: '2024-10-15' },
    { id: '2', title: 'Cloud Architecture', org: 'AWS Academy', date: '2024-05-20' },
    { id: '3', title: 'CTF Top 10', org: 'HackTheBox', date: '2023-12-01' },
  ]

  return (
    <section id="certs" className="px-6 py-16 max-w-4xl mx-auto">
      <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-8 flex items-center gap-4">
        <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">認定</span>
        / Certificates
      </h2>
      
      <div className="flex flex-col gap-3">
        {certs.map(c => (
          <div 
            key={c.id} 
            onClick={() => setSelectedCert(c.title)}
            className="border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/50 p-4 flex justify-between items-center hover:bg-[var(--color-neon-cyan)]/5 hover:border-[var(--color-neon-cyan)]/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <span className="text-[var(--color-neon-cyan)]/40 font-mono text-xs">[{c.id}]</span>
              <div>
                <h3 className="text-[var(--color-ink)] group-hover:text-[var(--color-neon-cyan)] transition-colors">{c.title}</h3>
                <p className="text-xs text-[var(--color-ink)]/50">{c.org}</p>
              </div>
            </div>
            <span className="text-xs font-mono text-[var(--color-neon-cyan)]/60 hidden sm:block">{c.date}</span>
          </div>
        ))}
      </div>

      <Modal open={!!selectedCert} onClose={() => setSelectedCert(null)}>
        <h3 className="text-xl text-[var(--color-neon-cyan)] mb-4">Сертификат: {selectedCert}</h3>
        <p className="text-[var(--color-ink)]/70">Тут будет картинка или подробное описание.</p>
      </Modal>
    </section>
  )
}