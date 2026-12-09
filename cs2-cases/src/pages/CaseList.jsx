import { Link } from 'react-router'
import { cases } from '../data/cases'

export default function CaseList() {
  return (
    <div>
      <h1>Choose a case</h1>
      <div className="grid">
        {cases.map((c) => (
          <Link key={c.id} to={`/cases/${c.id}`} className="card">
            <img src={c.image} alt={c.name} />
            <h2>{c.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  )
}