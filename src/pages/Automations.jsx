import { Link } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'
import { actions, triggers } from './NewRule.jsx'

export default function Automations() {
  const { workspace, role } = useStore()
  return (
    <>
      <PageHeader
        title="Automations"
        subtitle="Rules run on their own when something happens in a project."
        crumbs={[
          { to: '/settings', label: 'Settings' },
          { to: '/settings/workspace', label: 'Workspace' },
        ]}
      >
        {role.canEdit && (
          <Link to="/settings/workspace/automations/new" className="button primary" id="automations-new-rule">
            New rule
          </Link>
        )}
      </PageHeader>
      {workspace.rules.length === 0 ? (
        <div className="card empty">
          <p className="muted">No rules yet. Create one to remind owners, move tasks or notify leads automatically.</p>
        </div>
      ) : (
        <ul className="card list" id="automation-rules">
          {workspace.rules.map((rule) => (
            <li key={rule.id}>
              <strong>{rule.name}</strong>
              <span className="muted small">
                When {triggers[rule.trigger]}, {actions[rule.action]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
