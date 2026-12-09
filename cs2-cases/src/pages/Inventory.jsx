import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { rarityChances } from '../data/cases'
import Banner from '../components/Banner'

// "AK-47 | Redline" wird zu { weapon: "AK-47", finish: "Redline" }
function splitName(name) {
  const [weapon, finish] = name.split(' | ')
  return { weapon, finish }
}

// je weiter hinten in rarityChances, desto seltener
function rarityRank(rarity) {
  return rarityChances.findIndex((r) => r.rarity === rarity)
}

export default function Inventory() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('rarest')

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

  async function handleDelete(item) {
    const confirmed = window.confirm('Do you really want to delete this skin?')

    if (!confirmed) return

    try {
      const response = await fetch(`http://localhost:3000/inventory/${item.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Could not delete skin')
      }

      setItems(items.filter((i) => i.id !== item.id))
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <p className="status">Loading...</p>
  }

  if (error) {
    return <p className="status error">{error}</p>
  }

  const shown = items
    .filter((item) => filter === 'All' || item.rarity === filter)
    .sort((a, b) => {
      if (sort === 'rarest') {
        return rarityRank(b.rarity) - rarityRank(a.rarity)
      }
      return b.openedAt.localeCompare(a.openedAt)
    })

  return (
    <div>
      <Banner
        title="My Inventory"
        subtitle={`${items.length} ${items.length === 1 ? 'skin' : 'skins'}`}
      />

      <section className="section">
        <h2 className="section-title">Your skins</h2>

        <div className="toolbar">
          <div className="chips">
            <button
              className={`chip ${filter === 'All' ? 'active' : ''}`}
              onClick={() => setFilter('All')}
            >
              All
            </button>
            {rarityChances.map((r) => (
              <button
                key={r.rarity}
                className={`chip ${filter === r.rarity ? 'active' : ''}`}
                style={{ '--c': r.color }}
                onClick={() => setFilter(r.rarity)}
              >
                {r.rarity}
              </button>
            ))}
          </div>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="rarest">Rarest first</option>
            <option value="newest">Newest first</option>
          </select>
        </div>

        {items.length === 0 && (
          <p className="status">Your inventory is empty. Open a case first!</p>
        )}

        {items.length > 0 && shown.length === 0 && (
          <p className="status">No skins with this rarity yet.</p>
        )}

        <div className="tiles">
          {shown.map((item) => {
            const { weapon, finish } = splitName(item.name)

            return (
              <div key={item.id} className="tile" style={{ '--c': item.color }}>
                <Link
                  to={`/inventory/${item.id}`}
                  className="tile-link"
                  title={`${item.name} (${item.rarity})`}
                >
                  <img src={item.image} alt={item.name} />
                  <span className="tile-weapon">{weapon}</span>
                  <span className="tile-finish">{finish}</span>
                </Link>

               <button
  className="tile-sell"
  onClick={() => handleDelete(item)}
  title="Delete this skin"
>
  Delete
</button>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}