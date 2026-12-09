import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import Cases from './pages/CaseList'
import CaseDetail from './pages/CaseDetail'
import Inventory from './pages/Inventory'
import SkinDetail from './pages/SkinDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/inventory/:id" element={<SkinDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}