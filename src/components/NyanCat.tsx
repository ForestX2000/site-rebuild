import { useEffect, useState } from 'react'

export function NyanCat() {
  const [isFlying, setIsFlying] = useState(false)
  const [direction, setDirection] = useState<'left' | 'right'>('right')
  const [topPos, setTopPos] = useState('50%')

  useEffect(() => {
    // Функция для запуска полета
    const triggerFlight = () => {
      // Случайное направление
      const dir = Math.random() > 0.5 ? 'right' : 'left'
      // Случайная высота (от 20% до 80% экрана)
      const top = `${Math.floor(Math.random() * 60) + 20}%`
      
      setDirection(dir)
      setTopPos(top)
      setIsFlying(true)

      // Длительность полета (4 секунды)
      setTimeout(() => setIsFlying(false), 4000)
    }

    // Запускаем проверку каждые 10 секунд (30% шанс)
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        triggerFlight()
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  if (!isFlying) return null

  return (
    <div 
      className="fixed pointer-events-none z-[9998]"
      style={{ 
        top: topPos,
        animation: direction === 'right' 
          ? 'fly-right 4s linear forwards' 
          : 'fly-left 4s linear forwards' 
      }}
    >
      {/* Стилизованный котик (можно заменить на картинку) */}
      <div className="relative flex items-center">
        {/* Радужный шлейф (только если летит вправо, для влево инвертируем) */}
        <div 
          className={`absolute h-2 w-32 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 blur-sm opacity-70 ${direction === 'right' ? '-left-32' : '-right-32'}`} 
          style={{ transform: direction === 'left' ? 'scaleX(-1)' : 'none' }}
        />
        
        {/* Сам котик (эмодзи или ASCII) */}
        <div className="text-4xl drop-shadow-[0_0_10px_#fff]">
          🐱
        </div>
      </div>
    </div>
  )
}