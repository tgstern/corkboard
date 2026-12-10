import { Link } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'

export default function Home() {
  const { person, workspace, role } = useStore()
  const active = workspace.projects.filter(({ status }) => status === 'active')
  const myTasks = active.flatMap((project) =>
    project.tasks.filter((task) => task.assignee === person.id && task.status === 'open').map((task) => ({ project, task })),
  )
  const setupLeft = [
    workspace.invites.length === 0 && 'Invite a teammate',
    !workspace.integrations.slack && 'Connect Slack',
    !workspace.security.sso && 'Configure SSO',
  ].filter(Boolean)

  return (
    <>
      <PageHeader title={`Good to see you, ${person.name.split(' ')[0]}`} subtitle="What's on your board today." />
      <div className="grid">
        <section className="card">
          <h2>Your tasks</h2>
          {myTasks.length === 0 ? (
            <p className="muted">Nothing assigned to you.</p>
          ) : (
            <ul className="list">
              {myTasks.map(({ project, task }) => (
                <li key={task.id}>
                  <Link to={`/projects/${project.id}/tasks/${task.id}`}>{task.title}</Link>
                  <span className="muted small">{project.name}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card">
          <h2>Active projects</h2>
          {active.length === 0 ? (
            <div className="empty">
              <p>No projects yet.</p>
              <Link to="/projects/new" className="button primary" id="home-create-first-project">
                Create your first project
              </Link>
            </div>
          ) : (
            <ul className="list">
              {active.map((project) => (
                <li key={project.id}>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                  <span className="muted small">{project.tasks.length} tasks</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        {role.canAdminister && setupLeft.length > 0 && (
          <section className="card">
            <h2>Finish setting up your workspace</h2>
            <ul className="list">
              {setupLeft.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to="/settings" className="button" id="home-open-settings">
              Open settings
            </Link>
          </section>
        )}
        <section className="card">
          <h2>Bring in existing work</h2>
          <p className="muted">Import tasks from a spreadsheet in three steps.</p>
          <Link to="/import" className="button" id="home-start-import">
            Import from CSV
          </Link>
        </section>
      </div>
    </>
  )
}
