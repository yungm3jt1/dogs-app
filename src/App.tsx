import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dogs from './pages/Dogs'
import DogDetails from './pages/DogDetails'
import DogsLayout from './layouts/DogsLayout'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dogs" element={<DogsLayout />}>
            <Route index element={<Dogs />} />
            <Route path=":id" element={<DogDetails />} />
          </Route>
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
