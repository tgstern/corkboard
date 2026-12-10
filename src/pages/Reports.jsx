import { PageHeader } from '../shell.jsx'
import { personById } from '../people.js'
import { useStore } from '../store.jsx'
import { track } from '../track.js'

export default function Reports() {
  const { workspace } = useStore()
  const tasks = workspace.projects.flatMap(({ tasks }) => tasks)
  const done = tasks.filter(({ status }) => status === 'done').length
  const byOwner = {}
  for (const task of tasks) {
    const key = task.assignee ?? 'unassigned'
    byOwner[key] = (byOwner[key] ?? 0) + 1
  }

  return (
    <>
      <PageHeader title="Reports" subtitle="How work is moving across your projects.">
        <button type="button" className="button" id="export-report" onClick={() => track('Report Exported')}>
          Export report
        </button>
      </PageHeader>
      <div className="grid">
        <section className="card stat">
          <p className="muted">Projects</p>
          <strong>{workspace.projects.length}</strong>
        </section>
        <section className="card stat">
          <p className="muted">Tasks done</p>
          <strong>
            {done} / {tasks.length}
          </strong>
        </section>
      </div>
      <section className="card">
        <h2>Tasks by owner</h2>
        <ul className="list">
          {Object.entries(byOwner).map(([owner, count]) => (
            <li key={owner}>
              {personById(owner)?.name ?? 'Unassigned'} <span className="muted">{count}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
