export function VerticalBanner({ text }: { text: string }) {
  return (
    <div className="vertical-jp text-[var(--color-neon-red)] text-xl md:text-2xl opacity-70 select-none">
      {text}
    </div>
  )
}