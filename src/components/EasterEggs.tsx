import { useEffect, useState } from 'react'

// Тип траектории
type Path = 'right-down' | 'right-up' | 'left-down' | 'left-up'

export function EasterEggs({ 
  nyanTrigger, 
  fishTrigger,
  onNyanEnd,
  onFishEnd
}: { 
  nyanTrigger: boolean
  fishTrigger: boolean
  onNyanEnd: () => void
  onFishEnd: () => void
}) {
  const [nyanPath, setNyanPath] = useState<Path>('right-down')
  const [nyanAngle, setNyanAngle] = useState(0)

  const [fishPath, setFishPath] = useState<Path>('right-down')
  const [fishAngle, setFishAngle] = useState(0)

  const getRandomPath = (): { path: Path, angle: number } => {
    const paths: Path[] = ['right-down', 'right-up', 'left-down', 'left-up']
    const path = paths[Math.floor(Math.random() * paths.length)]
    
    let angle = 0
    if (path === 'right-down') angle = 25
    if (path === 'right-up') angle = -25
    if (path === 'left-down') angle = -25
    if (path === 'left-up') angle = 25

    return { path, angle }
  }

  useEffect(() => {
    if (nyanTrigger) {
      const { path, angle } = getRandomPath()
      setNyanPath(path)
      setNyanAngle(angle)
    }
  }, [nyanTrigger])

  useEffect(() => {
    if (fishTrigger) {
      const { path, angle } = getRandomPath()
      setFishPath(path)
      setFishAngle(angle)
    }
  }, [fishTrigger])

  const getAnimationName = (path: Path) => {
    switch (path) {
      case 'right-down': return 'fly-diag-right-down'
      case 'right-up': return 'fly-diag-right-up'
      case 'left-down': return 'fly-diag-left-down'
      case 'left-up': return 'fly-diag-left-up'
    }
  }

  return (
    <>
      {nyanTrigger && (
        <div 
          className="fixed top-0 left-0 pointer-events-none z-[9998]"
          style={{ 
            animation: `${getAnimationName(nyanPath)} 4s linear forwards` 
          }}
          onAnimationEnd={onNyanEnd}
        >
          <img 
            src={`${import.meta.env.BASE_URL}nyan.gif`} 
            alt="nyan" 
            className="w-24" 
            style={{ 
              transform: `rotate(${nyanAngle}deg) ${nyanPath.includes('left') ? 'scaleX(-1)' : ''}` 
            }} 
          />
        </div>
      )}

      {fishTrigger && (
        <div 
          className="fixed top-0 left-0 pointer-events-none z-[9998] font-mono text-[var(--color-neon-cyan)] text-2xl"
          style={{ 
            animation: `${getAnimationName(fishPath)} 5s linear forwards` 
          }}
          onAnimationEnd={onFishEnd}
        >
          <span 
            style={{ 
              display: 'inline-block', 
              // Только поворот по углу, без инверсии!
              transform: `rotate(${fishAngle}deg)` 
            }}
          >
            {/* Выбираем правильный ASCII в зависимости от направления */}
            {fishPath.includes('right') ? '><((((">' : '<")))><'}
          </span>
        </div>
      )}
    </>
  )
}