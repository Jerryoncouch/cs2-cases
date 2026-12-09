import { Link } from 'react-router'
import { cases } from '../data/cases'

export default function Cases() {
  return (
    <div>
      <h1>Choose a case</h1>
      {cases.map((c) => (
        <Link key={???} to={`/cases/${???}`}>
          <img src={???} alt={c.name} width="150" />
          <h2>{???}</h2>
        </Link>
      ))}
    </div>
  )
}