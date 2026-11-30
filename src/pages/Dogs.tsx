import { useState } from 'react'
import DogCard from '../components/DogCard'
import dogs from '../data/dogs.json'

function Dogs() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
      {filteredDogs.length === 0 ? (
        <p className="empty-message" role="status">Nie znaleziono żadnych ras</p>
      ) : (
        <div className="dogs-grid">
          {filteredDogs.map((dog) => (
            <DogCard key={dog.id} dog={dog} />
          ))}
        </div>
      )}
    </>
  )
}

export default Dogs
