import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'
import { trackSetupCompleted } from '../milestones.js'
import { track } from '../track.js'

const integrations = [
  { key: 'slack', name: 'Slack', body: 'Post project updates to a channel.', connect: 'Connect Slack' },
  { key: 'github', name: 'GitHub', body: 'Link pull requests to tasks.', connect: 'Connect GitHub' },
  { key: 'calendar', name: 'Calendar', body: 'Show due dates on your calendar.', connect: 'Connect calendar' },
]

export default function Integrations() {
  const { workspaceKey, workspace, update } = useStore()
  const toggle = (key, connected) => {
    update((ws) => ({ ...ws, integrations: { ...ws.integrations, [key]: connected } }))
    track(connected ? 'Integration Connected' : 'Integration Disconnected', { integration: key })
    trackSetupCompleted(workspaceKey, workspace, { ...workspace, integrations: { ...workspace.integrations, [key]: connected } })
  }

  return (
    <>
      <PageHeader title="Integrations" crumbs={[{ to: '/settings', label: 'Settings' }]} />
      <div className="grid">
        {integrations.map(({ key, name, body, connect }) => (
          <section className="card" key={key}>
            <h2>{name}</h2>
            <p className="muted">{body}</p>
            {workspace.integrations[key] ? (
              <button type="button" className="button" id={`disconnect-${key}`} onClick={() => toggle(key, false)}>
                Disconnect
              </button>
            ) : (
              <button type="button" className="button primary" id={`connect-${key}`} onClick={() => toggle(key, true)}>
                {connect}
              </button>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
