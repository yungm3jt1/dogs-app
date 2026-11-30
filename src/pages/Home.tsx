import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <h1>Dogs App</h1>
      <p>
        Poznaj rasy psów, porównuj ich wagę i orientacyjne ceny.
        Aplikacja pozwoli Ci wyszukiwać, sortować i filtrować rasy,
        przeglądać ich opisy oraz wybierać ulubione.
      </p>
      <Link to="/dogs">Przejdź do listy ras</Link>
    </>
  )
}

export default Home
