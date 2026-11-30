import { useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import DogCard from '../components/DogCard'
import dogs from '../data/dogs.json'
import type { DogsOutletContext } from '../layouts/DogsLayout'

function Dogs() {
  const { favoriteIds } = useOutletContext<DogsOutletContext>()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const sortParam = searchParams.get('sort') ?? 'default'
  const sort = ['default', 'name-asc', 'price-asc', 'price-desc'].includes(sortParam)
    ? sortParam
    : 'default'
  const sizeParam = searchParams.get('size') ?? 'all'
  const size = ['all', 'small', 'medium', 'large'].includes(sizeParam)
    ? sizeParam
    : 'all'

  const searchedDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )
  const filteredDogs = searchedDogs.filter((dog) => {
    switch (size) {
      case 'small':
        return dog.weight <= 5
      case 'medium':
        return dog.weight > 5 && dog.weight <= 10
      case 'large':
        return dog.weight > 10
      default:
        return true
    }
  })
  const sortedDogs = [...filteredDogs]

  switch (sort) {
    case 'name-asc':
      sortedDogs.sort((firstDog, secondDog) => firstDog.name.localeCompare(secondDog.name, 'pl'))
      break
    case 'price-asc':
      sortedDogs.sort((firstDog, secondDog) => firstDog.price - secondDog.price)
      break
    case 'price-desc':
      sortedDogs.sort((firstDog, secondDog) => secondDog.price - firstDog.price)
      break
  }

  function updateSearchParam(name: 'sort' | 'size', value: string) {
    const params = new URLSearchParams(searchParams)
    params.set(name, value)
    setSearchParams(params)
  }

  return (
    <>
      <div className="page-heading">
        <h1>Rasy psów</h1>
        <p className="favorites-count" role="status">Ulubione rasy: {favoriteIds.length}</p>
      </div>
      <div className="dog-filters">
        <div className="filter-field">
          <label htmlFor="breed-search">Wyszukaj rasę</label>
          <input
            id="breed-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Wpisz nazwę lub jej fragment"
          />
        </div>
        <div className="filter-field">
          <label htmlFor="sort">Sortuj według</label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => updateSearchParam('sort', event.target.value)}
          >
            <option value="default">Kolejność domyślna</option>
            <option value="name-asc">Nazwa A–Z</option>
            <option value="price-asc">Cena rosnąco</option>
            <option value="price-desc">Cena malejąco</option>
          </select>
        </div>
        <div className="filter-field">
          <label htmlFor="size">Wielkość psa</label>
          <select
            id="size"
            value={size}
            onChange={(event) => updateSearchParam('size', event.target.value)}
          >
            <option value="all">Wszystkie psy</option>
            <option value="small">Małe — do 5 kg</option>
            <option value="medium">Średnie — powyżej 5 do 10 kg</option>
            <option value="large">Duże — powyżej 10 kg</option>
          </select>
        </div>
      </div>

      {sortedDogs.length === 0 ? (
        <p className="empty-message" role="status">
          Nie znaleziono żadnych ras
        </p>
      ) : (
        <div className="dogs-grid">
          {sortedDogs.map((dog) => (
            <DogCard key={dog.id} dog={dog} />
          ))}
        </div>
      )}
    </>
  )
}

export default Dogs
