const CACHE_TTL = 60 * 60 * 1000 // 1 час

export async function fetchWithCache<T>(url: string, cacheKey: string): Promise<T> {
  const cachedData = localStorage.getItem(cacheKey)
  const cachedTime = localStorage.getItem(`${cacheKey}_time`)

  // Если кэш есть и он свежий (меньше часа)
  if (cachedData && cachedTime && Date.now() - Number(cachedTime) < CACHE_TTL) {
    return JSON.parse(cachedData) as T
  }

  // Иначе делаем запрос
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network response was not ok')
  
  const data = await res.json()
  
  // Сохраняем в кэш
  localStorage.setItem(cacheKey, JSON.stringify(data))
  localStorage.setItem(`${cacheKey}_time`, Date.now().toString())
  
  return data as T
}