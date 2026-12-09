import { NavLink, Outlet, useNavigate } from 'react-router'

export default function Layout({ loggedIn, onLogout }) {
  const navigate = useNavigate()

  function handleLogout() {
    onLogout()
    navigate('/')
  }

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">CS2 CASES</span>

          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/cases">Cases</NavLink>
            <NavLink to="/inventory">Inventory</NavLink>
          </nav>

          {loggedIn ? (
            <button className="secondary" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <NavLink to="/login" className="login-link">
              Login
            </NavLink>
          )}
        </div>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </div>
  )
}