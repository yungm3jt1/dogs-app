import { useState } from 'react'
import { Outlet } from 'react-router-dom'

export interface DogsOutletContext {
  favoriteIds: number[]
  toggleFavorite: (dogId: number) => void
}

function DogsLayout() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  function toggleFavorite(dogId: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(dogId)
        ? currentIds.filter((id) => id !== dogId)
        : [...currentIds, dogId],
    )
  }

  const outletContext: DogsOutletContext = { favoriteIds, toggleFavorite }

  return <Outlet context={outletContext} />
}

export default DogsLayout
