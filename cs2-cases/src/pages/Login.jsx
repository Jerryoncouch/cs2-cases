import { useState } from 'react'
import { useNavigate } from 'react-router'
import Banner from '../components/Banner'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()

    if (username === 'player' && password === 'cs2') {
      onLogin()
      navigate('/inventory')
    } else {
      setError('Wrong username or password')
    }
  }

  return (
    <div>
      <Banner title="Login" subtitle="Log in to see your inventory." />

      <section className="section">
        <form onSubmit={handleSubmit}>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />

          <button type="submit" className="green">
            Log in
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </section>
    </div>
  )
}