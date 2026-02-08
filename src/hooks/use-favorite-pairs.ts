import { useCallback, useState } from 'react'

const STORAGE_KEY = 'favorite-pairs'

function loadFavoriteIds(fallbackIds: string[]): Set<string> {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return new Set(JSON.parse(stored) as string[])
  }
  return new Set(fallbackIds)
}

function saveFavoriteIds(ids: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]))
}

export function useFavoritePairs(defaultIds: string[]) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() =>
    loadFavoriteIds(defaultIds),
  )

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      saveFavoriteIds(next)
      return next
    })
  }, [])

  return { favoriteIds, toggleFavorite }
}
