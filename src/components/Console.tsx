import { useState } from 'react'
import type { KeyboardEvent } from 'react'

const COMMANDS: Record<string, string> = {
  help: 'доступные команды: help, about, projects, contacts, clear',
  about: 'Гений, миллиардер, плейбой, филантроп',
  projects: 'см. раздел /projects',
  contacts: 'github: /ForestX2000 | email: rabotafigna2021@gmail.com',
}

export function Console() {
  const [history, setHistory] = useState<string[]>(['> введите help'])
  const [input, setInput] = useState('')

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return
    const cmd = input.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setHistory([])
    } else {
      setHistory(prev => [...prev, `$ ${cmd}`, COMMANDS[cmd] ?? `команда не найдена: ${cmd}`])
    }
    setInput('')
  }

  return (
    <div className="border border-[var(--color-neon-cyan)]/30 bg-[var(--color-bg-soft)] p-4 font-mono text-sm">
      <div className="h-40 overflow-y-auto mb-2 whitespace-pre-wrap">
        {history.join('\n')}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[var(--color-neon-red)]">$</span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKey}
          className="flex-1 bg-transparent outline-none text-[var(--color-ink)]"
          placeholder="введите команду..."
        />
      </div>
    </div>
  )
}