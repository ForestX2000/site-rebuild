import { useEffect, useState } from 'react'

// Добавили onComplete в пропсы
export function Terminal({ lines, onComplete }: { lines: string[]; onComplete?: () => void }) {
  const [text, setText] = useState('')
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    if (lineIdx >= lines.length) {
      if (onComplete) onComplete() // Вызываем, когда всё напечатано
      return
    }
    const current = lines[lineIdx]
    if (charIdx < current.length) {
      const t = setTimeout(() => {
        setText(prev => prev + current[charIdx])
        setCharIdx(c => c + 1)
      }, 30) // Чуть ускорил печать (было 40)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setText(prev => prev + '\n')
      setLineIdx(l => l + 1)
      setCharIdx(0)
    }, 200) // Пауза между строками
    return () => clearTimeout(t)
  }, [charIdx, lineIdx, lines, onComplete])

  return (
    <pre className="whitespace-pre-wrap text-[var(--color-neon-cyan)] text-glow-cyan text-sm md:text-lg leading-relaxed font-mono">
      {text}
      <span className="animate-pulse">_</span>
    </pre>
  )
}