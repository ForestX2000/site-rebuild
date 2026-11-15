export function Certificates() {
  const certs = [
    { title: 'Hackathon Winner', issuer: 'Hackathon X', date: '2024-10-15', id: 'CRT-0x1A' },
    { title: 'Cloud Architecture', issuer: 'Cloud Provider', date: '2024-08-20', id: 'CRT-0x2B' },
    { title: 'CTF Top 10', issuer: 'CTF Platform', date: '2023-12-01', id: 'CRT-0x3C' },
  ]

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
          {certs.map((c, i) => (
            <div 
              key={i} 
              className="magnetic-target clip-corner cursor-none transition-all duration-300 hover:-translate-y-1 block"
            >
              <div className="clip-corner-inner p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--color-bg-soft)]">
                <div>
                  <h3 className="text-lg text-[var(--color-ink)]">{c.title}</h3>
                  <p className="text-[var(--color-ink)]/60 text-sm mt-1">{c.issuer}</p>
                </div>
                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs">
                  <span className="text-[var(--color-neon-cyan)]/70">DATE: {c.date}</span>
                  <span className="text-[var(--color-neon-cyan)]/40">ID: {c.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}