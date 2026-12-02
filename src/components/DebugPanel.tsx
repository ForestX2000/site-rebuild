import { useState } from 'react'

export function DebugPanel({ 
  onTriggerNyan, 
  onTriggerFish, 
  onTriggerSamurai 
}: { 
  onTriggerNyan: () => void
  onTriggerFish: () => void
  onTriggerSamurai: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-4 left-4 z-[99999] font-mono text-xs">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[var(--color-bg-soft)] border border-[var(--color-neon-red)] text-[var(--color-neon-red)] px-3 py-1 mb-2 hover:bg-[var(--color-neon-red)] hover:text-[var(--color-bg)] transition"
      >
        {isOpen ? '[ CLOSE DEBUG ]' : '[ OPEN DEBUG ]'}
      </button>

      {isOpen && (
        <div className="flex flex-col gap-2 p-3 border border-[var(--color-neon-cyan)]/30 bg-[var(--color-bg-soft)]/90 backdrop-blur-md">
          <button onClick={onTriggerNyan} className="text-left px-2 py-1 border border-[var(--color-neon-cyan)]/30 hover:bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)]">
            ► Force Nyan Cat
          </button>
          <button onClick={onTriggerFish} className="text-left px-2 py-1 border border-[var(--color-neon-cyan)]/30 hover:bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)]">
            ► Force ASCII Fish
          </button>
          <button onClick={onTriggerSamurai} className="text-left px-2 py-1 border border-[var(--color-neon-cyan)]/30 hover:bg-[var(--color-neon-cyan)]/10 text-[var(--color-neon-cyan)]">
            ► Force Samurai
          </button>
        </div>
      )}
    </div>
  )
}