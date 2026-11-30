import { Link, useOutletContext, useParams } from 'react-router-dom'
import dogs from '../data/dogs.json'
import type { DogsOutletContext } from '../layouts/DogsLayout'

function DogDetails() {
  const { favoriteIds, toggleFavorite } = useOutletContext<DogsOutletContext>()
  const { id } = useParams()
  const dogId = Number(id)
  const dog = dogs.find((dog) => dog.id === dogId)

  if (!dog) {
    return (
      <>
        <h1>Nie znaleziono rasy psa</h1>
        <Link to="/dogs">Wróć do listy ras</Link>
      </>
    )
  }

  const isFavorite = favoriteIds.includes(dog.id)

  return (
    <article className="dog-details">
      <Link to="/dogs">Wróć do listy ras</Link>
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price.toLocaleString('pl-PL')} PLN</p>
      <p>{dog.description}</p>
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(dog.id)}
      >
        {isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
      </button>
    </article>
  )
}

export default DogDetails
