import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isOnCyan, setIsOnCyan] = useState(false)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const interactiveEl = target.closest('a, button, input, .cursor-pointer, .magnetic-target')
      
      if (interactiveEl) {
        setIsHovering(true)
        // Если у элемента есть класс cursor-cyan (или он бирюзовый), делаем курсор красным
        if (interactiveEl.classList.contains('cursor-cyan')) {
          setIsOnCyan(true)
        } else {
          setIsOnCyan(false)
        }
      } else {
        setIsHovering(false)
        setIsOnCyan(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <div
      className={`custom-cursor ${isHovering ? 'is-hovering' : ''} ${isOnCyan ? 'on-cyan' : ''}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  )
}