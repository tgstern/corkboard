import { useState } from 'react'
import { PageHeader } from '../shell.jsx'
import { roles, teammates } from '../people.js'
import { newId, useStore } from '../store.jsx'
import { trackSetupCompleted } from '../milestones.js'
import { track } from '../track.js'

export default function Members() {
  const { workspaceKey, workspace, update } = useStore()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('member')

  const invite = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    const newInvite = { id: newId('i'), email: email.trim(), role }
    update((ws) => ({ ...ws, invites: [...ws.invites, newInvite] }))
    track('Teammate Invited', { role })
    trackSetupCompleted(workspaceKey, workspace, { ...workspace, invites: [...workspace.invites, newInvite] })
    setEmail('')
  }

  return (
    <>
      <PageHeader title="Members" crumbs={[{ to: '/settings', label: 'Settings' }]} />
      <form className="card inline-form" onSubmit={invite} id="invite-form">
        <input id="invite-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="teammate@company.com" />
        <select id="invite-role" value={role} onChange={(e) => setRole(e.target.value)}>
          {Object.entries(roles).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <button type="submit" className="button primary" id="invite-teammate">
          Invite teammate
        </button>
      </form>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {teammates(workspaceKey).map((person) => (
            <tr key={person.id}>
              <td>{person.name}</td>
              <td>{roles[person.role].label}</td>
              <td>Active</td>
            </tr>
          ))}
          {workspace.invites.map((invite) => (
            <tr key={invite.id}>
              <td>{invite.email}</td>
              <td>{roles[invite.role].label}</td>
              <td>Invited</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
