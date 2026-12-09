import { Link, Outlet, useNavigate } from 'react-router'

export default function Layout({ loggedIn, onLogout }) {
  const navigate = useNavigate()

  function handleLogout() {
    onLogout()
    navigate('/')
  }

  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cases">Cases</Link>
        <Link to="/inventory">Inventory</Link>
        {loggedIn ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
      <Outlet />
    </div>
  )
}