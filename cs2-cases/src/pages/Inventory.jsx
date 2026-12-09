import { useState, useEffect } from 'react'
import { Link } from 'react-router'

export default function Inventory() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadInventory() {
      try {
        const response = await fetch('http://localhost:3000/inventory')

        if (!response.ok) {
          throw new Error('Could not load inventory')
        }

        const data = await response.json()
        setItems(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadInventory()
  }, [])

  async function handleSell(item) {
    const confirmed = window.confirm('Do you really want to sell this skin?')

    if (!confirmed) return

    try {
      const response = await fetch(`http://localhost:3000/inventory/${item.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not sell skin')
      }

      setItems(items.filter((i) => i.id !== item.id))
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div>
      <h1>My Inventory</h1>

      {items.map((item) => (
        <div key={item.id}>
          <img src={item.image} alt={item.name} width="150" />
          <h2>{item.name}</h2>
          <p>{item.rarity}</p>
          <p>{item.caseName}</p>

          <Link to={`/inventory/${item.id}`}>View details / Edit note</Link>

          <button onClick={() => handleSell(item)}>Sell</button>
        </div>
      ))}
    </div>
  )
}