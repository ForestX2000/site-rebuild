import type { ReactNode } from 'react'

export function Modal({ open, onClose, children }: {
  open: boolean
  onClose: () => void
  children: ReactNode
}) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="max-w-lg w-full border border-[var(--color-neon-cyan)]/40 bg-[var(--color-bg-soft)] p-6 relative"
        onClick={e => e.stopPropagation()}
      >
        <button
          className="absolute top-2 right-3 text-[var(--color-neon-red)] text-xl"
          onClick={onClose}
          aria-label="close"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  )
}