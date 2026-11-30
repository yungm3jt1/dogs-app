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
    </article>
  )
}

export default DogCard
