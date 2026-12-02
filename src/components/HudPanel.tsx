import { useState, useEffect } from 'react'

export function HudPanel({ position }: { position: 'left' | 'right' }) {
  const [coords, setCoords] = useState({ lat: '35.6895', lon: '139.6917' })
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const interval = setInterval(() => {
      // Немного сдвигаем координаты для эффекта "живого" GPS
      setCoords(prev => ({
        lat: (parseFloat(prev.lat) + (Math.random() - 0.5) * 0.001).toFixed(4),
        lon: (parseFloat(prev.lon) + (Math.random() - 0.5) * 0.001).toFixed(4),
      }))
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const isLeft = position === 'left'

  // Одинаковая прозрачность для всех элементов
  const textClass = "text-[var(--color-neon-cyan)]/60 text-[10px] font-mono uppercase tracking-widest"

  return (
    <div className={`hidden lg:flex absolute top-1/2 -translate-y-1/2 flex-col gap-2 ${isLeft ? 'left-8 items-start' : 'right-8 items-end text-right'} pointer-events-none`}>
      {isLeft ? (
        <>
          <div className={textClass}>[SYS_CHECK]</div>
          <div className={textClass}>[MEM_ALLOC]</div>
          <div className={textClass}>[NET_PING]</div>
          <div className={textClass}>[DATA_STREAM]</div>
        </>
      ) : (
        <>
          <div className={`${textClass} text-[var(--color-neon-red)]/60`}>TIME: {time}</div>
          <div className={textClass}>LAT: {coords.lat} N</div>
          <div className={textClass}>LON: {coords.lon} E</div>
          <div className={textClass}>NODE: TOKYO-01</div>
          <div className={textClass}>SECURE_BOOT: ACTIVE</div>
        </>
      )}
    </div>
  )
}