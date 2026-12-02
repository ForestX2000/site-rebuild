import { useState, useEffect } from 'react'

export function AdBanner() {
  const [isFlickering, setIsFlickering] = useState(false)

  // Эффект случайного мерцания (как у старого неонового табло)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsFlickering(true)
      setTimeout(() => setIsFlickering(false), 200)
    }, 5000 + Math.random() * 5000) // Мерцает раз в 5-10 секунд

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative group cursor-none">
      
      {/* Внешняя рамка в стиле HUD */}
      <div className="absolute -inset-1 border border-[var(--color-neon-cyan)]/30 rounded-sm clip-corner pointer-events-none transition-colors group-hover:border-[var(--color-neon-cyan)]/70" />
      
      {/* Контент рекламы */}
      <div className={`relative bg-[var(--color-bg-soft)]/80 border border-[var(--color-neon-cyan)]/20 p-5 backdrop-blur-sm overflow-hidden flex flex-col items-center text-center ${isFlickering ? 'opacity-50' : 'opacity-100'} transition-opacity duration-75`}>
        
        {/* Верхняя техническая плашка */}
        <div className="text-[9px] text-[var(--color-neon-cyan)]/50 font-mono tracking-widest uppercase mb-2">
          // ADVERTISEMENT //
        </div>

        {/* Сам текст объявления */}
        <div className="text-[var(--color-neon-red)] text-xl font-bold tracking-widest mb-1 text-glow-red">
          КУПЛЮ ГАРАЖ
        </div>
        
        {/* Контактные данные */}
        <div className="text-[var(--color-ink)]/70 text-xs font-mono mb-3">
          +7 (999) 133-7-133
        </div>

        {/* Нижний декоративный ряд */}
        <div className="w-full flex justify-between items-center text-[8px] font-mono text-[var(--color-neon-cyan)]/30 border-t border-[var(--color-neon-cyan)]/20 pt-2 mt-1">
          <span>ID: 0xGARAGE</span>
          <span className="animate-pulse">● ACTIVE</span>
        </div>

        {/* Фоновый шум/сканлайны внутри блока (для эффекта старого табло) */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
      </div>

    </div>
  )
}