import { useEffect, useState } from 'react'

export function ParallaxHex() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      setOffset({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div 
      className="fixed inset-0 pointer-events-none opacity-50 z-0 bg-hex-dark"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)`, willChange: 'transform' }}
    />
  )
}