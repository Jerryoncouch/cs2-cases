import { useState } from 'react'
import { useNavigate } from 'react-router'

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
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>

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

      <button type="submit">Log in</button>
      {error && <p>{error}</p>}
    </form>
  )
}