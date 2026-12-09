import { Navigate, Outlet } from 'react-router'

export default function ProtectedRoute({ loggedIn }) {
  if (!loggedIn) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}