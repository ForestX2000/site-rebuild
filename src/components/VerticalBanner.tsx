export function VerticalBanner({ text }: { text: string }) {
  return (
    <div 
      className="vertical-jp text-[var(--color-neon-red)] text-3xl md:text-4xl opacity-90 select-none text-glow-red"
      style={{ writingMode: 'vertical-rl', textOrientation: 'upright', letterSpacing: '0.3em' }}
    >
      {text}
    </div>
  )
}