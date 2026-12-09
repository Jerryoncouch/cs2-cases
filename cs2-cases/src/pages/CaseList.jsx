import { Link } from 'react-router'
import { cases } from '../data/cases'

export default function CaseList() {
  return (
    <div>
      <h1>Choose a case</h1>
      {cases.map((c) => (
        <Link key={c.id} to={`/cases/${c.id}`}>
          <img src={c.image} alt={c.name} width="150" />
          <h2>{c.name}</h2>
        </Link>
      ))}
    </div>
  )
}