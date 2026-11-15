export function About() {
  return (
    <section id="about" className="px-6 py-24 max-w-4xl mx-auto relative overflow-hidden">
      
      {/* Вертикальная вывеска слева */}
      <div className="hidden lg:block absolute left-0 top-10 vertical-jp text-[var(--color-neon-cyan)]/20 text-2xl">
        自己紹介
      </div>

      {/* Огромный фоновый иероглиф */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-jp whitespace-nowrap">自己紹介</span>
      </div>

      {/* Контент в HUD-рамке */}
      <div className="relative z-10 hud-corner p-8 border border-[var(--color-neon-cyan)]/20 bg-[var(--color-bg-soft)]/50 backdrop-blur-sm">
        <h2 className="text-2xl font-jp text-[var(--color-neon-cyan)] mb-6 flex items-center gap-4">
          <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1">自己紹介</span>
          / About
        </h2>
        
        <p className="text-[var(--color-ink)]/80 leading-relaxed text-lg">
          Привет. Я студент-программист, увлекаюсь разработкой веб-приложений, 
          изучаю кибербезопасность и участвую в хакатонах. 
          Мой стек: React, TypeScript, Node.js.
        </p>
      </div>
    </section>
  )
}