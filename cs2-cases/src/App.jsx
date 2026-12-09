import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import CaseList from './pages/CaseList'
import CaseDetail from './pages/CaseDetail'
import Inventory from './pages/Inventory'
import SkinDetail from './pages/SkinDetail'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    () => localStorage.getItem('loggedIn') === 'true'
  )

  function handleLogin() {
    localStorage.setItem('loggedIn', 'true')
    setLoggedIn(true)
  }

  function handleLogout() {
    localStorage.removeItem('loggedIn')
    setLoggedIn(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={<Layout loggedIn={loggedIn} onLogout={handleLogout} />}
        >
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/cases" element={<CaseList />} />
          <Route path="/cases/:id" element={<CaseDetail />} />

          <Route element={<ProtectedRoute loggedIn={loggedIn} />}>
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory/:id" element={<SkinDetail />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}