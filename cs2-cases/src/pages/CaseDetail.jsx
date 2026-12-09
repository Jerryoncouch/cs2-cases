import { useParams } from 'react-router'
import { cases } from '../data/cases'

export default function CaseDetail() {
  const { id } = useParams()
  const currentCase = cases.find((c) => c.id === id)

  if (!currentCase) {
    return <p>Case not found</p>
  }

  return (
    <div>
      <h1>{currentCase.name}</h1>
      <img src={currentCase.image} alt={currentCase.name} width="150" />
      <button>Open case</button>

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