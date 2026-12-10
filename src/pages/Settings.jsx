import { Link } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'

const sections = [
  { to: '/settings/workspace', id: 'settings-workspace', title: 'Workspace', body: 'Name, defaults and automations.', admin: false },
  { to: '/settings/members', id: 'settings-members', title: 'Members', body: 'Invite teammates and manage roles.', admin: true },
  { to: '/settings/integrations', id: 'settings-integrations', title: 'Integrations', body: 'Connect Slack, GitHub and calendars.', admin: true },
  { to: '/settings/security', id: 'settings-security', title: 'Security', body: 'Single sign-on, audit log and two-factor.', admin: true },
]

export default function Settings() {
  const { role } = useStore()
  return (
    <>
      <PageHeader title="Settings" />
      <div className="grid">
        {sections
          .filter(({ admin }) => !admin || role.canAdminister)
          .map(({ to, id, title, body }) => (
            <Link key={to} to={to} className="card link-card" id={id}>
              <h2>{title}</h2>
              <p className="muted">{body}</p>
            </Link>
          ))}
      </div>
    </>
  )
}
