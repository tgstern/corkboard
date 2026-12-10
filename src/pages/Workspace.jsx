import { Link } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { workspaces } from '../people.js'
import { useStore } from '../store.jsx'

export default function Workspace() {
  const { workspaceKey, workspace } = useStore()
  return (
    <>
      <PageHeader title="Workspace" crumbs={[{ to: '/settings', label: 'Settings' }]} />
      <section className="card form">
        <label>
          Workspace name
          <input id="workspace-name" defaultValue={workspaces[workspaceKey].name} />
        </label>
        <label>
          Plan
          <input id="workspace-plan" value={workspaces[workspaceKey].plan} readOnly />
        </label>
      </section>
      <Link to="/settings/workspace/automations" className="card link-card" id="workspace-automations">
        <h2>Automations</h2>
        <p className="muted">{workspace.rules.length} rules keep projects moving without manual follow-up.</p>
      </Link>
    </>
  )
}
