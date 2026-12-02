import { useState, useEffect, useRef } from 'react'

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?'

export function CorruptText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text.split(''))
  const [isHovering, setIsHovering] = useState(false)
  const isHoveringRef = useRef(false)

  useEffect(() => {
    isHoveringRef.current = isHovering
  }, [isHovering])

  // Фоновое гниение
  useEffect(() => {
    const interval = setInterval(() => {
      if (isHoveringRef.current) return

      setDisplayText(prev => {
        const next = [...prev]
        const idx = Math.floor(Math.random() * text.length)
        
        if (Math.random() > 0.5) {
          next[idx] = text[idx]
        } else {
          next[idx] = CHARS[Math.floor(Math.random() * CHARS.length)]
        }
        return next
      })
    }, 150)

    return () => clearInterval(interval)
  }, [text])

  // Дешифровка при наведении
  useEffect(() => {
    if (!isHovering) return

    let currentIdx = 0
    const interval = setInterval(() => {
      setDisplayText(prev => {
        const next = [...prev]
        
        // ЖЕСТКО восстанавливаем ВСЕ буквы от 0 до currentIdx (включительно)
        // Это гарантирует, что первая буква не останется сломанной
        for (let i = 0; i <= currentIdx; i++) {
          next[i] = text[i]
        }
        return next
      })
      
      currentIdx++
      
      if (currentIdx >= text.length) {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [isHovering, text])

  // Сброс при убирании мышки (без таймера, чтобы не было конфликтов)
  useEffect(() => {
    if (!isHovering) {
      setDisplayText(text.split(''))
    }
  }, [isHovering, text])

  return (
    <span
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="cursor-crosshair transition-colors hover:text-[var(--color-neon-cyan)] inline-block"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      {displayText.join('')}
    </span>
  )
}