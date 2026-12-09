import { useState, useEffect } from 'react'
import { useParams } from 'react-router'

export default function SkinDetail() {
  const { id } = useParams()

  const [skin, setSkin] = useState(null)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadSkin() {
      try {
        const response = await fetch(`http://localhost:3000/inventory/${id}`)

        if (!response.ok) {
          throw new Error('Skin not found')
        }

        const data = await response.json()
        setSkin(data)
        setNote(data.note)
      } catch (err) {
        setError(err.message)
      }
    }

    loadSkin()
  }, [id])

  async function saveNote() {
    try {
      const response = await fetch(`http://localhost:3000/inventory/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          note: note,
        }),
      })

      if (!response.ok) {
        throw new Error('Could not save note')
      }

      setMessage('Note saved!')
    } catch {
      setMessage('Could not save note. Is the server running?')
    }
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!skin) {
    return <p>Loading...</p>
  }

  return (
    <div>
      <h1>{skin.name}</h1>

      <img src={skin.image} alt={skin.name} width="200" />

      <p>{skin.rarity}</p>

      <h2>My Note</h2>

      <textarea value={note} onChange={(e) => setNote(e.target.value)} />

      <button onClick={saveNote}>Save note</button>
      {message && <p>{message}</p>}
    </div>
  )
}