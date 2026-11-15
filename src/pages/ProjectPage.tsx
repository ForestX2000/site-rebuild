import { useParams, Link } from 'react-router-dom'

export function ProjectPage() {
  const { id } = useParams()
  return (
    <div className="min-h-screen p-8 scanlines">
      <Link to="/" className="text-[var(--color-neon-cyan)] hover:underline mb-8 inline-block">
        ← Назад
      </Link>
      <h1 className="text-3xl font-mono text-[var(--color-neon-red)]">Проект: {id}</h1>
      <p className="mt-4 text-[var(--color-ink)]/70">Тут будет подробное описание проекта.</p>
    </div>
  )
}