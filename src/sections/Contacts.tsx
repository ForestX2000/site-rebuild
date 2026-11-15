export function Contacts() {
  const links = [
    { label: 'GitHub', url: 'https://github.com/ForestX2000', icon: 'GH' },
    { label: 'Telegram', url: 'https://t.me/ForestX2000', icon: 'TG' },
    { label: 'Email', url: 'mailto:rabotafigna2021@gmail.com', icon: '@' },
  ]

  return (
    <section id="contacts" className="px-6 py-16 max-w-4xl mx-auto relative z-10">
      <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-8 flex items-center gap-4">
        <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">連絡先</span>
        / Contacts
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {links.map((l, i) => (
          <a 
            key={i} 
            href={l.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="magnetic-target clip-corner clip-corner-red block transition-all duration-300 hover:-translate-y-1"
          >
            <div className="clip-corner-inner p-6 flex flex-col items-center gap-2">
              <span className="text-2xl font-bold text-[var(--color-neon-red)] transition-transform">{l.icon}</span>
              <span className="text-sm text-[var(--color-ink)]">{l.label}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}