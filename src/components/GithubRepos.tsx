import { useEffect, useState } from 'react'
import { fetchWithCache } from '../utils/cache'

type Repo = {
  id: number
  name: string
  description: string
  html_url: string
  languages?: string[] // Делаем необязательным
  language?: string    // Добавляем на случай старых данных
  stargazers_count: number
  updated_at: string
}

export function GithubRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_WORKER_URL || ''
    const fallbackUser = import.meta.env.VITE_GITHUB_USERNAME || 'ForestX2000'
    
    const url = baseUrl 
      ? `${baseUrl}/repos?t=${Date.now()}` // Добавили t для сброса кэша
      : `https://api.github.com/users/${fallbackUser}/repos?sort=updated&per_page=6`

    fetchWithCache<Repo[]>(url, 'github_repos_v2') // Сменили ключ кэша, чтобы подтянуть новые данные
      .then(data => {
        setRepos(data)
        setLoading(false)
      })
      .catch(err => {
        console.error("Ошибка загрузки репозиториев:", err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="font-mono text-[var(--color-neon-cyan)] animate-pulse mt-8">
        {'>'} FETCHING_PUBLIC_REPOS...
      </div>
    )
  }

  if (repos.length === 0) return null

  return (
    <div className="mt-16">
      <h3 className="text-xl font-jp text-[var(--color-neon-cyan)] mb-6 flex items-center gap-4">
        <span className="bg-[var(--color-neon-cyan)]/10 px-2 py-1 text-sm">リポジトリ</span>
        / Repositories
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {repos.map(repo => {
          // Безопасно достаем языки
          const tags = repo.languages && repo.languages.length > 0 
            ? repo.languages 
            : [repo.language || 'Unknown']

          return (
            <a 
              key={repo.id} 
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-target clip-corner cursor-none transition-all duration-300 hover:-translate-y-1 block group"
            >
              <div className="clip-corner-inner p-5 h-full flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg text-[var(--color-ink)] group-hover:text-[var(--color-neon-cyan)] transition-colors font-bold">
                    {repo.name}
                  </h4>
                  <div className="flex items-center gap-1 text-xs font-mono text-[var(--color-ink)]/50">
                    <span className="text-[var(--color-neon-red)]">★</span>
                    {repo.stargazers_count}
                  </div>
                </div>
                
                <p className="text-[var(--color-ink)]/60 text-sm mb-4 line-clamp-2 flex-1">
                  {repo.description || 'Описание отсутствует...'}
                </p>
                
                <div className="flex justify-between items-end mt-auto pt-4 border-t border-[var(--color-ink)]/10">
                  <div className="flex flex-wrap gap-1">
                    {tags.map(lang => (
                      <span key={lang} className="text-[9px] font-mono border border-[var(--color-neon-cyan)]/30 px-1.5 py-0.5 text-[var(--color-neon-cyan)]/70 whitespace-nowrap">
                        {lang}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-[var(--color-ink)]/40 ml-2 whitespace-nowrap">
                    {new Date(repo.updated_at).toLocaleDateString('en-GB')}
                  </span>
                </div>
              </div>
            </a>
          )
        })}
      </div>
    </div>
  )
}