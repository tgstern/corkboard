import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { teammates } from '../people.js'
import { newId, useProject, useStore } from '../store.jsx'
import { track, trackAgent } from '../track.js'
import { draftTasks, PIP_AGENT_ID } from './Assistant.jsx'

export default function Project() {
  const { projectId } = useParams()
  const { project, updateProject } = useProject(projectId)
  const { workspaceKey, role } = useStore()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [suggestions, setSuggestions] = useState(null)
  const [pipConversationId] = useState(() => crypto.randomUUID())

  if (!project) return <p className="muted">That project doesn't exist.</p>
  const people = teammates(workspaceKey)

  const addTask = (taskTitle) => {
    updateProject((p) => ({ ...p, tasks: [...p.tasks, { id: newId('t'), title: taskTitle, assignee: null, status: 'open', comments: [] }] }))
    track('Task Added', { projectId })
  }

  const submitTask = (event) => {
    event.preventDefault()
    if (!title.trim()) return
    addTask(title.trim())
    setTitle('')
  }

  const assign = (taskId, assignee) => {
    updateProject((p) => ({ ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, assignee: assignee || null } : t)) }))
    track('Task Assigned', { projectId })
  }

  const complete = (taskId) => {
    updateProject((p) => ({ ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, status: 'done' } : t)) }))
    track('Task Completed', { projectId })
  }

  const draftWithPip = () => {
    trackAgent('prompt', { agentId: PIP_AGENT_ID, conversationId: pipConversationId, messageId: crypto.randomUUID(), content: `Draft tasks for ${project.name}`, suggestedPrompt: true, fileUploaded: false })
    const drafted = draftTasks(project.name)
    setSuggestions(drafted)
    trackAgent('agent_response', { agentId: PIP_AGENT_ID, conversationId: pipConversationId, messageId: crypto.randomUUID(), content: drafted.join('\n') })
  }

  const archive = () => {
    updateProject((p) => ({ ...p, status: 'archived' }))
    track('Project Archived', { projectId })
    navigate('/projects')
  }

  const open = project.tasks.filter(({ status }) => status === 'open')
  const done = project.tasks.filter(({ status }) => status === 'done')

  return (
    <>
      <PageHeader title={project.name} subtitle={project.description} crumbs={[{ to: '/projects', label: 'Projects' }]}>
        {role.canEdit && (
          <button type="button" className="button" id="draft-tasks-with-pip" onClick={draftWithPip}>
            Draft tasks with Pip
          </button>
        )}
        {role.canEdit && project.status === 'active' && (
          <button type="button" className="button danger" id="archive-project" onClick={archive}>
            Archive project
          </button>
        )}
      </PageHeader>

      {suggestions && (
        <section className="card pip" id="pip-suggestions">
          <h2>Pip suggests</h2>
          <ul className="list">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                {suggestion}
                <button
                  type="button"
                  className="button small"
                  onClick={() => {
                    addTask(suggestion)
                    setSuggestions((list) => list.filter((item) => item !== suggestion))
                  }}
                >
                  Add
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {role.canEdit && (
        <form className="inline-form" onSubmit={submitTask} id="add-task-form">
          <input id="add-task-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" />
          <button type="submit" className="button primary" id="add-task-submit">
            Add task
          </button>
        </form>
      )}

      <section className="board">
        <div className="column">
          <h2>Open ({open.length})</h2>
          {open.map((task) => (
            <article className="task-card" key={task.id}>
              <Link to={`/projects/${project.id}/tasks/${task.id}`} className="task-title">
                {task.title}
              </Link>
              <div className="task-row">
                <select aria-label="Assignee" className="assignee-select" value={task.assignee ?? ''} disabled={!role.canEdit} onChange={(e) => assign(task.id, e.target.value)}>
                  <option value="">Unassigned</option>
                  {people.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.name}
                    </option>
                  ))}
                </select>
                {role.canEdit && (
                  <button type="button" className="button small mark-complete" onClick={() => complete(task.id)}>
                    Mark complete
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="column">
          <h2>Done ({done.length})</h2>
          {done.map((task) => (
            <article className="task-card done" key={task.id}>
              <Link to={`/projects/${project.id}/tasks/${task.id}`} className="task-title">
                {task.title}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
