import { Link } from 'react-router-dom'
import type { Dog } from '../types/Dog'

interface DogCardProps {
  dog: Dog
}

function DogCard({ dog }: DogCardProps) {
  return (
    <article className="dog-card">
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weight} kg</p>
      <p>Cena: {dog.price.toLocaleString('pl-PL')} PLN</p>
      <Link to={`/dogs/${dog.id}`} aria-label={`Zobacz szczegóły rasy ${dog.name}`}>
        Zobacz szczegóły
      </Link>
    </article>
  )
}

export default DogCard
