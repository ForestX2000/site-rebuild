export function Contacts() {
  const links = [
    { label: 'GitHub', url: 'https://github.com/ForestX2000', icon: 'GH' },
    { label: 'Telegram', url: 'https://t.me/ForestX2000', icon: 'TG' },
    { label: 'Email', url: 'mailto:rabotafigna2021@gmail.com', icon: '@' },
  ]

  return (
    <section id="contacts" className="px-6 py-24 max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">連絡先</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] flex items-center gap-4">
            <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">連絡先</span>
            / Contacts
          </h2>
          <span className="hidden sm:block text-[10px] font-mono text-[var(--color-neon-cyan)]/40">
            CHANNEL_OPEN // AWAITING_INPUT
          </span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {links.map((l, i) => (
            <a 
              key={i} 
              href={l.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="magnetic-target clip-corner clip-corner-red cursor-none transition-all duration-300 hover:-translate-y-1 block"
            >
              <div className="clip-corner-inner p-6 flex flex-col items-center gap-2 bg-[var(--color-bg-soft)]">
                <span className="text-2xl font-bold text-[var(--color-neon-red)] transition-transform">{l.icon}</span>
                <span className="text-sm text-[var(--color-ink)]">{l.label}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}