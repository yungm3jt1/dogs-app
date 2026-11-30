import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DogCard from '../components/DogCard'
import dogs from '../data/dogs.json'

function Dogs() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const sortParam = searchParams.get('sort') ?? 'default'
  const sort = ['default', 'name-asc', 'price-asc', 'price-desc'].includes(sortParam)
    ? sortParam
    : 'default'

  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )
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

  function handleSortChange(value: string) {
    const params = new URLSearchParams(searchParams)
    params.set('sort', value)
    setSearchParams(params)
  }

  return (
    <>
      <h1>Rasy psów</h1>
      <div className="search-field">
        <label htmlFor="breed-search">Wyszukaj rasę</label>
        <input
          id="breed-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Wpisz nazwę lub jej fragment"
        />
      </div>
      <label htmlFor="sort">Sortuj według</label>
      <select
        id="sort"
        value={sort}
        onChange={(event) => handleSortChange(event.target.value)}
      >
        <option value="default">Kolejność domyślna</option>
        <option value="name-asc">Nazwa A–Z</option>
        <option value="price-asc">Cena rosnąco</option>
        <option value="price-desc">Cena malejąco</option>
      </select>

      {sortedDogs.length === 0 ? (
        <p className="empty-message" role="status">Nie znaleziono żadnych ras</p>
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
