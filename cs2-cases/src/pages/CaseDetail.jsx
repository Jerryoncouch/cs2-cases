import { useParams } from 'react-router'
import { cases, rarityChances } from '../data/cases'

function drawRarity() {
  const roll = Math.random() * 100
  let sum = 0
  for (const r of rarityChances) {
    sum += r.chance
    if (roll < sum) return r.rarity
  }
  return rarityChances[0].rarity
}

function drawSkin(skins) {
  const rarity = drawRarity()
  const pool = skins.filter((s) => s.rarity === rarity)
  const index = Math.floor(Math.random() * pool.length)
  return pool[index]
}

export default function CaseDetail() {
  const { id } = useParams()
  const currentCase = cases.find((c) => c.id === id)

  if (!currentCase) {
    return <p>Case not found</p>
  }

  function handleOpen() {
    const skin = drawSkin(currentCase.skins)
    console.log(skin)
  }

  return (
    <div>
      <h1>{currentCase.name}</h1>
      <img src={currentCase.image} alt={currentCase.name} width="150" />
      <button onClick={handleOpen}>Open case</button>

      <h2>Contents</h2>
      {currentCase.skins.map((skin) => (
        <div key={skin.id} style={{ border: `2px solid ${skin.color}` }}>
          <img src={skin.image} alt={skin.name} width="100" />
          <p>{skin.name}</p>
          <p>{skin.rarity}</p>
        </div>
      ))}
    </div>
  )
}