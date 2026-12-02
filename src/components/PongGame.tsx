import { useEffect, useRef, useState } from 'react'

type Ball = {
  x: number
  y: number
  vx: number
  vy: number
  isRed: boolean
  isYellow: boolean
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
}

export function PongGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [score, setScore] = useState({ player: 0, ai: 0 })
  
  const stateRef = useRef({ isPlaying: false, isPaused: false })

  useEffect(() => {
    stateRef.current = { isPlaying, isPaused }
  }, [isPlaying, isPaused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height

    let animationFrameId: number
    let isWaiting = false
    let timeoutId: ReturnType<typeof setTimeout>

    // --- ЗВУК ---
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
    const playSound = (frequency: number, type: OscillatorType = 'square', duration: number = 0.05) => {
      if (audioCtx.state === 'suspended') audioCtx.resume()
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime)
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + duration)
    }

    // --- ФИЗИКА (КЛАССИЧЕСКАЯ) ---
    const paddleWidth = 10, paddleHeight = 60
    let playerY = canvas.height / 2 - paddleHeight / 2
    let playerVelocity = 0
    const playerAccel = 1.5 
    const playerFriction = 0.85 
    const playerMaxSpeed = 10

    let aiY = canvas.height / 2 - paddleHeight / 2
    let aiVelocity = 0
    const aiMaxSpeed = 5.5

    let balls: Ball[] = []
    let particles: Particle[] = []
    let fieldBonuses: { x: number, y: number, type: 'red' | 'yellow' }[] = []
    
    // --- КОНСТАНТЫ СКОРОСТИ ---
    const BALL_BASE_SPEED = 7 // Скорость мяча (не меняется)
    const MAX_BOUNCE_ANGLE = Math.PI / 3 // 60 градусов
    
    let screenShake = 0
    let resetTriggered = false

    const createBall = (): Ball => {
      // Случайный начальный угол (в пределах 45 градусов)
      const angle = (Math.random() - 0.5) * (Math.PI / 2)
      const dir = Math.random() > 0.5 ? 1 : -1
      
      return {
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * BALL_BASE_SPEED * dir,
        vy: Math.sin(angle) * BALL_BASE_SPEED,
        isRed: false,
        isYellow: false
      }
    }

    const spawnParticles = (x: number, y: number, color: string, count: number = 10) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x, y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          life: 1,
          maxLife: Math.random() * 0.5 + 0.5,
          color
        })
      }
    }

    const resetGame = () => {
      isWaiting = true
      balls = []
      fieldBonuses = []
      particles = []
      screenShake = 0
      resetTriggered = true
      playerY = canvas.height / 2 - paddleHeight / 2
      aiY = canvas.height / 2 - paddleHeight / 2
      playerVelocity = 0
      aiVelocity = 0
      
      timeoutId = setTimeout(() => {
        isWaiting = false
        resetTriggered = false
        balls.push(createBall())
      }, 1500)
    }

    const spawnBonus = () => {
      if (fieldBonuses.length > 2) return
      const paddingX = 50
      const x = Math.random() * (canvas.width - paddingX * 2) + paddingX
      const paddingY = 40
      const y = Math.random() * (canvas.height - paddingY * 2) + paddingY
      const type = Math.random() > 0.5 ? 'red' : 'yellow'
      const isTooClose = fieldBonuses.some(b => Math.hypot(b.x - x, b.y - y) < 80)
      if (!isTooClose) fieldBonuses.push({ x, y, type })
    }

    const keys: Record<string, boolean> = {}
    
    const handleKeyDown = (e: KeyboardEvent) => {
      
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return
      }

      if (['ArrowUp', 'ArrowDown', 'KeyW', 'KeyS', 'Escape'].includes(e.code)) e.preventDefault()
      
      if (e.code === 'Escape') {
        if (stateRef.current.isPlaying) setIsPaused(prev => !prev)
        return
      }
      keys[e.code] = true
    }
    
    const handleKeyUp = (e: KeyboardEvent) => keys[e.code] = false

    window.addEventListener('keydown', handleKeyDown, { capture: true })
    window.addEventListener('keyup', handleKeyUp, { capture: true })

    const handlePointerMove = (e: TouchEvent | MouseEvent) => {
      if (stateRef.current.isPaused || !stateRef.current.isPlaying) return
      e.preventDefault()
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
      const canvasRect = canvas.getBoundingClientRect()
      const relativeY = clientY - canvasRect.top
      playerY = Math.max(0, Math.min(canvas.height - paddleHeight, relativeY - paddleHeight / 2))
      playerVelocity = 0
    }

    canvas.addEventListener('touchstart', handlePointerMove, { passive: false })
    canvas.addEventListener('touchmove', handlePointerMove, { passive: false })
    canvas.addEventListener('mousemove', handlePointerMove)

    const update = () => {
      if (!stateRef.current.isPlaying || stateRef.current.isPaused) return

      // Управление игроком
      if (keys['KeyW'] || keys['ArrowUp']) playerVelocity -= playerAccel
      else if (keys['KeyS'] || keys['ArrowDown']) playerVelocity += playerAccel
      else playerVelocity *= playerFriction
      
      playerVelocity = Math.max(-playerMaxSpeed, Math.min(playerMaxSpeed, playerVelocity))
      playerY += playerVelocity
      if (playerY < 0) { playerY = 0; playerVelocity = 0 }
      if (playerY > canvas.height - paddleHeight) { playerY = canvas.height - paddleHeight; playerVelocity = 0 }

      // Управление ИИ
            if (!isWaiting && balls.length > 0) {
        const redBallThreat = balls.find(b => b.isRed && b.vx > 0 && !b.isYellow)
        let targetY = canvas.height / 2 - paddleHeight / 2 // По умолчанию центр
        
        if (redBallThreat) {
          // ИИ пытается избежать красного шара
          if (redBallThreat.y < canvas.height / 2) targetY = canvas.height - paddleHeight - 10
          else targetY = 10
        } else {
          const targetBall = balls.find(b => b.vx > 0 && !b.isYellow && !b.isRed) || balls[0]
          if (targetBall) {
            // ОШИБКА: ИИ целится не точно в центр, а со смещением (погрешность до 25 пикселей)
            const error = (Math.random() - 0.5) * 50 
            targetY = targetBall.y - paddleHeight / 2 + error
            
            // Если мяч летит далеко, ИИ не дергается, а ждет
            if (targetBall.x < canvas.width / 2) {
              targetY = canvas.height / 2 - paddleHeight / 2
            }
          }
        }

        const clampedY = Math.max(0, Math.min(canvas.height - paddleHeight, targetY))
        const diff = clampedY - aiY
        
        // ЗАДЕРЖКА: ИИ начинает двигаться, только если разница больше 15 пикселей
        if (Math.abs(diff) > 15) {
          // Скорость ИИ снижена (aiAccel = 0.6)
          aiVelocity += Math.sign(diff) * 0.6
        } else {
          aiVelocity *= 0.8
        }
      }
      
      aiVelocity = Math.max(-aiMaxSpeed, Math.min(aiMaxSpeed, aiVelocity))
      aiY += aiVelocity
      if (aiY < 0) { aiY = 0; aiVelocity = 0 }
      if (aiY > canvas.height - paddleHeight) { aiY = canvas.height - paddleHeight; aiVelocity = 0 }

      if (isWaiting) return

      if (Math.random() < 0.005) spawnBonus()

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.life -= 0.02
        if (p.life <= 0) particles.splice(i, 1)
      })

      if (screenShake > 0) screenShake *= 0.9

      balls.forEach((ball, index) => {
        if (resetTriggered) return 
        
        // ДВИЖЕНИЕ (БЕЗ МНОЖИТЕЛЕЙ)
        ball.x += ball.vx
        ball.y += ball.vy
        const ballRadius = 8

        if (ball.isYellow) {
          if (ball.x < -50 || ball.x > canvas.width + 50) balls.splice(index, 1)
          return 
        }

        // Отскок от стен
        if (ball.y - ballRadius <= 0 || ball.y + ballRadius >= canvas.height) {
          ball.vy = -ball.vy
          ball.y = Math.max(ballRadius, Math.min(canvas.height - ballRadius, ball.y))
          playSound(400, 'sine', 0.02)
        }

        // Столкновение с бонусами
        fieldBonuses = fieldBonuses.filter(bonus => {
          const dist = Math.hypot(ball.x - bonus.x, ball.y - bonus.y)
          if (dist < ballRadius + 15) {
            playSound(800, 'square', 0.1)
            spawnParticles(bonus.x, bonus.y, bonus.type === 'red' ? '#ff0000' : '#ffff00', 15)
            if (bonus.type === 'yellow') {
              balls.push({ x: ball.x, y: ball.y, vx: ball.vx, vy: ball.vy, isRed: false, isYellow: true })
              ball.vx = -ball.vx
              ball.vy = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 4 + 3)
            }
            if (bonus.type === 'red') ball.isRed = true
            return false
          }
          return true
        })

        // --- КЛАССИЧЕСКИЙ ОТСКОК ОТ ИГРОКА ---
        if (ball.x - ballRadius <= paddleWidth && ball.vx < 0 && ball.y + ballRadius >= playerY && ball.y - ballRadius <= playerY + paddleHeight) {
          if (ball.isRed) {
            playSound(100, 'sawtooth', 0.5); spawnParticles(ball.x, ball.y, '#ff0000', 30)
            setScore(s => ({ ...s, player: Math.max(0, s.player - 1) })); resetGame(); return
          }
          
          // Вычисляем точку удара (от -1 до 1)
          const hitPos = (ball.y - (playerY + paddleHeight / 2)) / (paddleHeight / 2)
          // Угол отскока (максимум 60 градусов)
          const bounceAngle = hitPos * MAX_BOUNCE_ANGLE
          
          // Задаем скорость и направление заново
          ball.vx = Math.cos(bounceAngle) * BALL_BASE_SPEED
          ball.vy = Math.sin(bounceAngle) * BALL_BASE_SPEED
          
          // Выталкиваем мяч
          ball.x = paddleWidth + ballRadius
          
          playSound(600, 'square', 0.05); screenShake = 5; spawnParticles(ball.x, ball.y, '#00e5ff', 10)
        }
        
        // --- КЛАССИЧЕСКИЙ ОТСКОК ОТ ИИ ---
        if (ball.x + ballRadius >= canvas.width - paddleWidth && ball.vx > 0 && ball.y + ballRadius >= aiY && ball.y - ballRadius <= aiY + paddleHeight) {
          if (ball.isRed) {
            playSound(100, 'sawtooth', 0.5); spawnParticles(ball.x, ball.y, '#ff0000', 30)
            setScore(s => ({ ...s, ai: Math.max(0, s.ai - 1) })); resetGame(); return
          }
          
          const hitPos = (ball.y - (aiY + paddleHeight / 2)) / (paddleHeight / 2)
          const bounceAngle = hitPos * MAX_BOUNCE_ANGLE
          
          // Летит влево
          ball.vx = -Math.cos(bounceAngle) * BALL_BASE_SPEED
          ball.vy = Math.sin(bounceAngle) * BALL_BASE_SPEED
          
          ball.x = canvas.width - paddleWidth - ballRadius
          
          playSound(500, 'square', 0.05); screenShake = 5; spawnParticles(ball.x, ball.y, '#ff003c', 10)
        }

        // Голы
        if (ball.x < -20) {
          if (ball.isRed) resetGame()
          else { setScore(s => ({ ...s, ai: s.ai + 1 })); playSound(300, 'sawtooth', 0.2); resetGame() }
          return
        }
        if (ball.x > canvas.width + 20) {
          if (ball.isRed) resetGame()
          else { setScore(s => ({ ...s, player: s.player + 1 })); playSound(700, 'sawtooth', 0.2); resetGame() }
          return
        }
      })

      if (!resetTriggered) {
        const activeBalls = balls.filter(b => !b.isYellow)
        if (activeBalls.length === 0 && balls.length > 0) {
          if (balls.every(b => b.x < -50 || b.x > canvas.width + 50)) resetGame()
        } else if (balls.length === 0) {
          resetGame()
        }
      }
    }

    const draw = () => {
      ctx.save()
      if (screenShake > 0) ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake)

      ctx.fillStyle = '#0b0b0f'
      ctx.fillRect(-20, -20, canvas.width + 40, canvas.height + 40)

      ctx.strokeStyle = 'rgba(0, 229, 255, 0.2)'
      ctx.setLineDash([5, 15])
      ctx.beginPath(); ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height); ctx.stroke()

      ctx.shadowBlur = 15
      ctx.shadowColor = '#00e5ff'
      ctx.fillStyle = '#00e5ff'
      ctx.fillRect(0, playerY, paddleWidth, paddleHeight)
      
      ctx.shadowColor = '#ff003c'
      ctx.fillStyle = '#ff003c'
      ctx.fillRect(canvas.width - paddleWidth, aiY, paddleWidth, paddleHeight)
      ctx.shadowBlur = 0

      ctx.font = 'bold 16px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      fieldBonuses.forEach(b => {
        ctx.fillStyle = b.type === 'red' ? '#ff0000' : '#ffff00'
        ctx.shadowBlur = 10
        ctx.shadowColor = ctx.fillStyle
        ctx.fillText(b.type === 'red' ? '[R]' : '[Y]', b.x, b.y)
        ctx.shadowBlur = 0
      })

      particles.forEach(p => {
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, 2, 2)
      })
      ctx.globalAlpha = 1

      if (isWaiting && stateRef.current.isPlaying) {
        ctx.beginPath()
        ctx.arc(canvas.width / 2, canvas.height / 2, 8, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
        ctx.fill()
      }

      balls.forEach(ball => {
        ctx.beginPath()
        ctx.arc(ball.x, ball.y, 8, 0, Math.PI * 2)
        if (ball.isRed) {
          ctx.fillStyle = '#ff0000'; ctx.shadowBlur = 15; ctx.shadowColor = '#ff0000'
        } else if (ball.isYellow) {
          ctx.fillStyle = 'rgba(255, 255, 0, 0.6)'; ctx.shadowBlur = 10; ctx.shadowColor = '#ffff00'
          ctx.setLineDash([3, 3]); ctx.strokeStyle = '#ffff00'; ctx.lineWidth = 2; ctx.stroke()
        } else {
          ctx.fillStyle = '#fff'; ctx.shadowBlur = 10; ctx.shadowColor = '#ffffff'
        }
        ctx.fill(); ctx.shadowBlur = 0; ctx.setLineDash([])
      })

      if (!stateRef.current.isPlaying) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = '#00e5ff'
        ctx.font = 'bold 20px monospace'
        ctx.fillText('READY TO START', canvas.width / 2, canvas.height / 2 - 20)
        ctx.font = '12px monospace'
        ctx.fillStyle = 'rgba(0, 229, 255, 0.5)'
        ctx.fillText('PRESS [ START ]', canvas.width / 2, canvas.height / 2 + 10)
      } else if (stateRef.current.isPaused) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.fillStyle = '#00e5ff'
        ctx.font = 'bold 24px monospace'
        ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2)
      }

      ctx.restore()
    }

    const loop = () => {
      update()
      draw()
      animationFrameId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(animationFrameId)
      clearTimeout(timeoutId)
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      window.removeEventListener('keyup', handleKeyUp, { capture: true })
      canvas.removeEventListener('touchstart', handlePointerMove)
      canvas.removeEventListener('touchmove', handlePointerMove)
      canvas.removeEventListener('mousemove', handlePointerMove)
      if (audioCtx.state !== 'closed') audioCtx.close()
    }
  }, [])

  const startGame = () => {
    setIsPlaying(true)
    setIsPaused(false)
    setScore({ player: 0, ai: 0 })
    if (isPlaying) {
      setIsPlaying(false)
      setTimeout(() => setIsPlaying(true), 50)
    }
  }

  return (
    <div className="clip-corner bg-[var(--color-neon-cyan)]/30 p-1 w-full relative">
      <div className="clip-corner-inner bg-[var(--color-bg)] w-full relative flex flex-col h-[300px] sm:h-[350px]">
        
        <div className="flex justify-between items-center px-4 py-2 border-b border-[var(--color-neon-cyan)]/20 font-mono text-xs text-[var(--color-neon-cyan)] z-10 bg-[var(--color-bg-soft)]">
          <span>PONG.EXE</span>
          <div className="flex gap-4 items-center">
            <span>{score.player} : {score.ai}</span>
            
            {isPlaying && (
              <button 
                onClick={(e) => {
                  e.currentTarget.blur()
                  setIsPaused(!isPaused)
                }}
                className="text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)]/20 px-2 py-0.5 border border-[var(--color-neon-cyan)]/50 transition cursor-none"
              >
                {isPaused ? '[ RESUME ]' : '[ PAUSE ]'}
              </button>
            )}
            
            <button 
              onClick={(e) => {
                e.currentTarget.blur()
                startGame()
              }}
              className="text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)]/20 px-2 py-0.5 border border-[var(--color-neon-red)]/50 transition cursor-none"
            >
              {isPlaying ? '[ RESTART ]' : '[ START ]'}
            </button>
          </div>
        </div>
        
        <canvas ref={canvasRef} className="w-full flex-1 touch-none" style={{ display: 'block' }} />
      </div>
    </div>
  )
}