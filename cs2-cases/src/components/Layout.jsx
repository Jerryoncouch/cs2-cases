import { Link, Outlet } from 'react-router'

export default function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cases">Cases</Link>
        <Link to="/inventory">Inventory</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Outlet />
    </div>
  )
}