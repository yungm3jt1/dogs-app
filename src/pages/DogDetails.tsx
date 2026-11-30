import { Link, useParams } from 'react-router-dom'
import dogs from '../data/dogs.json'

function DogDetails() {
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

  return (
    <article className="dog-details">
      <Link to="/dogs">Wróć do listy ras</Link>
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price.toLocaleString('pl-PL')} PLN</p>
      <p>{dog.description}</p>
    </article>
  )
}

export default DogDetails
