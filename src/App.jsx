import './App.css'
import NavBar from './components/NavBar'
import PageNotFound from './components/PageNotFound'
import Home from './Pages/Home'
import WatchList from './Pages/WatchList'
import { Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} ></Route>
        <Route path='/watchlist' element={<WatchList />} />
        <Route path='*' element={<PageNotFound />}></Route>
      </Routes>

    </>
  )
}

export default App
