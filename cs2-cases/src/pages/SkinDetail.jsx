import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import Banner from '../components/Banner'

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
    return <p className="status error">{error}</p>
  }

  if (!skin) {
    return <p className="status">Loading...</p>
  }

  return (
    <div>
      <Banner title={skin.name} subtitle={`${skin.rarity} · ${skin.caseName}`} />

      <section className="section">
        <div className="detail">
          <div className="detail-image" style={{ '--c': skin.color }}>
            <img src={skin.image} alt={skin.name} />
          </div>

          <div>
            <h2 className="section-title">My note</h2>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} />
            <button onClick={saveNote}>Save note</button>
            {message && <p className="notice">{message}</p>}
          </div>
        </div>
      </section>
    </div>
  )
}