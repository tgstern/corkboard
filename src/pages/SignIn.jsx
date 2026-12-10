import { useLocation, useNavigate } from 'react-router-dom'
import { people, roles, workspaces } from '../people.js'
import { useStore } from '../store.jsx'
import { track } from '../track.js'

export default function SignIn() {
  const { signIn } = useStore()
  const navigate = useNavigate()
  const location = useLocation()

  const choose = (person) => {
    signIn(person.id)
    track('Signed In', { role: person.role })
    navigate(location.state?.from ?? '/', { replace: true })
  }

  return (
    <div className="sign-in">
      <h1>Sign in to Corkboard</h1>
      <p className="subtitle">Pick who you are. Each person has their own workspace and role.</p>
      <ul className="people">
        {people.map((person) => (
          <li key={person.id}>
            <button type="button" className="person" id={`sign-in-${person.id}`} onClick={() => choose(person)}>
              <span className="avatar">{person.initials}</span>
              <span>
                <strong>{person.name}</strong>
                <span className="muted">
                  {roles[person.role].label} · {workspaces[person.workspace].name}
                </span>
                <span className="muted small">{person.blurb}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
