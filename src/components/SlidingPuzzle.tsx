import { useState, useEffect, useRef } from 'react'

export function SlidingPuzzle() {
  const [board, setBoard] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [isWon, setIsWon] = useState(false)
  const [isStarted, setIsStarted] = useState(false)
  const [time, setTime] = useState(0)
  
  // Реф для отслеживания наведения мыши
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Таймер
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (isStarted && !isWon) {
      interval = setInterval(() => setTime(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [isStarted, isWon])

  // Инициализация игры
  const shuffleBoard = () => {
    const solved = Array.from({ length: 15 }, (_, i) => i + 1)
    solved.push(0)

    let currentBoard = [...solved]
    // Перемешиваем 150 раз, чтобы гарантировать решаемость
    for (let i = 0; i < 150; i++) {
      const emptyIdx = currentBoard.indexOf(0)
      const possibleMoves = getPossibleMoves(emptyIdx)
      const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)]
      
      currentBoard[emptyIdx] = currentBoard[randomMove]
      currentBoard[randomMove] = 0
    }

    setBoard(currentBoard)
    setMoves(0)
    setTime(0)
    setIsWon(false)
    setIsStarted(true)
  }

  const getPossibleMoves = (emptyIdx: number) => {
    const moves = []
    const row = Math.floor(emptyIdx / 4)
    const col = emptyIdx % 4

    if (row > 0) moves.push(emptyIdx - 4) // Вверх
    if (row < 3) moves.push(emptyIdx + 4) // Вниз
    if (col > 0) moves.push(emptyIdx - 1) // Влево
    if (col < 3) moves.push(emptyIdx + 1) // Вправо

    return moves
  }

  // Обработка клика
  const handleTileClick = (index: number) => {
    if (isWon) return
    const emptyIdx = board.indexOf(0)
    const possibleMoves = getPossibleMoves(emptyIdx)

    if (possibleMoves.includes(index)) {
      moveTile(index, emptyIdx)
    }
  }

  // Перемещение плитки
  const moveTile = (tileIdx: number, emptyIdx: number) => {
    const newBoard = [...board]
    newBoard[emptyIdx] = newBoard[tileIdx]
    newBoard[tileIdx] = 0
    setBoard(newBoard)
    setMoves(m => m + 1)
    playSound(400)
    checkWin(newBoard)
  }

  // Обработка клавиатуры
  useEffect(() => {
    if (!isHovered || isWon) return

    const handleKeyDown = (e: KeyboardEvent) => {

      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return
      }
      
      // Блокируем скролл страницы
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        e.preventDefault()
      }

      const key = e.key.toLowerCase()
      const emptyIdx = board.indexOf(0)
      const row = Math.floor(emptyIdx / 4)
      const col = emptyIdx % 4
      let targetIdx = -1

      // Логика: если нажимаем Вверх, мы двигаем плитку, которая СНИЗУ от пустой
      // (как будто толкаем пустоту вверх)
      if (key === 'arrowup' || key === 'w') {
        if (row < 3) targetIdx = emptyIdx + 4 // Берем плитку снизу
      } else if (key === 'arrowdown' || key === 's') {
        if (row > 0) targetIdx = emptyIdx - 4 // Берем плитку сверху
      } else if (key === 'arrowleft' || key === 'a') {
        if (col < 3) targetIdx = emptyIdx + 1 // Берем плитку справа
      } else if (key === 'arrowright' || key === 'd') {
        if (col > 0) targetIdx = emptyIdx - 1 // Берем плитку слева
      }

      if (targetIdx !== -1) {
        moveTile(targetIdx, emptyIdx)
      }
    }

    window.addEventListener('keydown', handleKeyDown, { capture: true })
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true })
  }, [board, isHovered, isWon])

  const checkWin = (currentBoard: number[]) => {
    for (let i = 0; i < 15; i++) {
      if (currentBoard[i] !== i + 1) return
    }
    if (currentBoard[15] !== 0) return
    setIsWon(true)
    playSound(1000)

    // --- ПРИКОЛЮХА ЗА ПОБЕДУ ---
    // Включаем глобальный режим
    document.body.classList.add('neon-overdrive')
    
    // Показываем уведомление
    const toast = document.createElement('div')
    toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 bg-[var(--color-bg-soft)] border-2 border-[var(--color-neon-cyan)] px-8 py-4 text-[var(--color-neon-cyan)] font-mono text-lg z-[99999] animate-fade-in shadow-[0_0_20px_var(--color-neon-cyan)]'
    toast.innerHTML = 'SYSTEM_OVERRIDE: ACCESS GRANTED<br/><span class="text-xs text-[var(--color-ink)]/60">You unlocked Neon Overdrive.</span>'
    document.body.appendChild(toast)

    setTimeout(() => {
      toast.remove()
    }, 5000)
  }
  // Звук
  const playSound = (freq: number) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'square'
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05)
      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start()
      osc.stop(audioCtx.currentTime + 0.05)
    } catch (e) {}
  }

  // Инициализация
  useEffect(() => {
    shuffleBoard()
  }, [])

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="clip-corner bg-[var(--color-neon-cyan)]/30 p-1 w-full relative"
    >
      <div className="clip-corner-inner bg-[var(--color-bg)] w-full relative flex flex-col h-[300px]">
        
        {/* HUD */}
        <div className="flex justify-between items-center px-4 py-2 border-b border-[var(--color-neon-cyan)]/20 font-mono text-xs text-[var(--color-neon-cyan)] z-10 bg-[var(--color-bg-soft)]">
          <span className="flex items-center gap-2">
            PUZZLE.EXE
            {isHovered && !isWon && <span className="text-[9px] text-[var(--color-ink)]/50 animate-pulse">[ WASD / ARROWS ]</span>}
          </span>
          <div className="flex gap-4 items-center">
            <span className="text-[var(--color-ink)]/60">MOVES: {moves}</span>
            <span className="text-[var(--color-ink)]/60">TIME: {time}s</span>
            <button 
              onClick={shuffleBoard}
              className="text-[var(--color-neon-red)] hover:bg-[var(--color-neon-red)]/20 px-2 py-0.5 border border-[var(--color-neon-red)]/50 transition cursor-none"
            >
              [ RESET ]
            </button>
          </div>
        </div>
        
        {/* Игровое поле */}
        <div className="flex-1 p-4 flex items-center justify-center relative bg-[var(--color-bg-soft)]/30">
          
          {/* Фоновая сетка (декор) */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-neon-cyan) 1px, transparent 1px)', backgroundSize: '10px 10px' }} />

          {isWon ? (
            <div className="flex flex-col items-center gap-4 animate-fade-in z-10">
              <div className="text-[var(--color-neon-cyan)] text-xl font-bold tracking-widest text-glow-cyan">
                ACCESS GRANTED
              </div>
              <div className="text-[var(--color-ink)]/60 font-mono text-sm">
                MOVES: {moves} | TIME: {time}s
              </div>
              <button 
                onClick={shuffleBoard}
                className="border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] px-6 py-2 font-mono hover:bg-[var(--color-neon-cyan)] hover:text-black transition cursor-none"
              >
                [ PLAY AGAIN ]
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-1 w-full max-w-[240px] aspect-square z-10">
              {board.map((tile, i) => {
                const isCorrect = tile === i + 1
                return (
                  <button
                    key={i}
                    onClick={() => handleTileClick(i)}
                    className={`
                      flex items-center justify-center font-mono text-lg font-bold border transition-all cursor-none relative
                      ${tile === 0 
                        ? 'bg-transparent border-transparent' 
                        : isCorrect
                          ? 'bg-[var(--color-neon-cyan)]/10 border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] shadow-[inset_0_0_10px_var(--color-neon-cyan)]'
                          : 'bg-[var(--color-bg)] border-[var(--color-ink)]/30 text-[var(--color-ink)]/80 hover:border-[var(--color-neon-cyan)] hover:text-[var(--color-neon-cyan)]'
                      }
                    `}
                  >
                    {tile !== 0 ? tile : ''}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}