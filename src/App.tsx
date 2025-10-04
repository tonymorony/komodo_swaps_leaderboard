import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Leaderboard from './pages/Leaderboard'
import { track } from './lib/analytics'
import './App.css'

function NavBar() {
  return null
}

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <RouteTracker />
      <Routes>
        <Route path="/" element={<Leaderboard />} />
        <Route path="*" element={<Leaderboard />} />
      </Routes>
    </BrowserRouter>
  )
}

function RouteTracker() {
  const location = useLocation()
  // simplistic route change tracker
  useEffect(() => {
    track('page_view', { path: location.pathname })
  }, [location])
  return null
}

export default App
