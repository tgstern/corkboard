import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'

export default function Projects() {
  const { workspace, role } = useStore()
  const [showArchived, setShowArchived] = useState(false)
  const projects = workspace.projects.filter(({ status }) => showArchived || status === 'active')

  return (
    <>
      <PageHeader title="Projects" subtitle="Every project in your workspace.">
        <label className="toggle">
          <input type="checkbox" id="projects-show-archived" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />
          Show archived
        </label>
        {role.canEdit && (
          <Link to="/projects/new" className="button primary" id="projects-new-project">
            New project
          </Link>
        )}
      </PageHeader>
      {workspace.projects.length === 0 ? (
        <div className="card empty" id="projects-empty-state">
          <h2>Start your first project</h2>
          <p className="muted">Projects hold your tasks, owners and due dates. Create one to get going.</p>
          {role.canEdit && (
            <Link to="/projects/new" className="button primary" id="projects-empty-new-project">
              New project
            </Link>
          )}
        </div>
      ) : (
        <table className="table" id="projects-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Open tasks</th>
              <th>Done</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                </td>
                <td>
                  <span className={`badge ${project.status}`}>{project.status}</span>
                </td>
                <td>{project.tasks.filter(({ status }) => status === 'open').length}</td>
                <td>{project.tasks.filter(({ status }) => status === 'done').length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
