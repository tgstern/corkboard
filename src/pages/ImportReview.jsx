import { Navigate, useNavigate } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { people } from '../people.js'
import { newId, useStore } from '../store.jsx'
import { track } from '../track.js'
import { readDraft } from '../importDraft.js'

export default function ImportReview() {
  const navigate = useNavigate()
  const { update } = useStore()
  const draft = readDraft()
  if (!draft) return <Navigate to="/import" replace />

  const column = (name) => draft.columns.indexOf(name)
  const rows = draft.rows.map((row) => ({
    title: row[column(draft.mapping.title)] ?? '',
    owner: row[column(draft.mapping.owner)] ?? '',
    project: row[column(draft.mapping.project)] || 'Imported tasks',
  }))

  const finish = () => {
    update((ws) => {
      let projects = ws.projects
      for (const row of rows.filter(({ title }) => title)) {
        const owner = people.find(({ name }) => name.split(' ')[0] === row.owner)
        const task = { id: newId('t'), title: row.title, assignee: owner?.id ?? null, status: 'open', comments: [] }
        projects = projects.some(({ name }) => name === row.project)
          ? projects.map((p) => (p.name === row.project ? { ...p, tasks: [...p.tasks, task] } : p))
          : [...projects, { id: newId('p'), name: row.project, description: 'Imported from CSV.', status: 'active', tasks: [task] }]
      }
      return { ...ws, projects }
    })
    track('Import Finished', { rows: rows.length })
    navigate('/projects')
  }

  return (
    <>
      <PageHeader title="Review import" subtitle="Step 3 of 3: check the tasks before they're created." crumbs={[{ to: '/import', label: 'Import' }, { to: '/import/map', label: 'Map fields' }]}>
        <button type="button" className="button primary" id="finish-import" onClick={finish}>
          Finish import
        </button>
      </PageHeader>
      <table className="table" id="import-review-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Owner</th>
            <th>Project</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row.title}</td>
              <td>{row.owner || '—'}</td>
              <td>{row.project}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
