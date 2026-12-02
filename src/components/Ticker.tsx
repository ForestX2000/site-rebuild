export function Ticker() {
  const textItems = [
    '/// SYSTEM ALERT: UNAUTHORIZED ACCESS DETECTED ///',
    'NODE: T0KYO-01',
    'ENCRYPTION: AES-256',
    'STATUS: STABLE',
    'DATA_STREAM: ACTIVE',
    'FIREWALL: ENABLED',
    'HINT: TRY KONAMI CODE (↑ ↑ ↓ ↓ ← → ← → B A)',
    'MEMORY: 0x7F4A',
    'CONNECTION: SECURE',
    'PROTOCOL: GHOST_PROTOCOL',
    'NODE: R0STOV-02',
  ]

  return (
    <div className="w-full overflow-hidden border-y border-[var(--color-neon-cyan)]/30 bg-[var(--color-bg-soft)] py-2 relative z-10">
      <div className="animate-marquee whitespace-nowrap font-mono text-xs text-[var(--color-neon-cyan)]/70 flex w-max">
        {/* Первый блок */}
        <div className="flex shrink-0">
          {textItems.concat(textItems).map((text, i) => (
            <span key={i} className="mx-4">{text}</span>
          ))}
        </div>
        {/* Дублирующий блок (для бесшовности) */}
        <div className="flex shrink-0">
          {textItems.concat(textItems).map((text, i) => (
            <span key={`dup-${i}`} className="mx-4">{text}</span>
          ))}
        </div>
      </div>
    </div>
  )
}