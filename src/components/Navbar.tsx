import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar" aria-label="Nawigacja główna">
      <Link to="/">Strona główna</Link>
      <Link to="/dogs">Rasy psów</Link>
    </nav>
  )
}

export default Navbar
