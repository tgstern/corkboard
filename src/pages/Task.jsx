import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { personById, teammates } from '../people.js'
import { useProject, useStore } from '../store.jsx'
import { trackProjectTasksCompleted } from '../milestones.js'
import { track } from '../track.js'

export default function Task() {
  const { projectId, taskId } = useParams()
  const { project, updateProject } = useProject(projectId)
  const { person, workspaceKey, role } = useStore()
  const [comment, setComment] = useState('')
  const task = project?.tasks.find(({ id }) => id === taskId)

  if (!task) return <p className="muted">That task doesn't exist.</p>

  const change = (fields) => updateProject((p) => ({ ...p, tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, ...fields } : t)) }))

  const postComment = (event) => {
    event.preventDefault()
    if (!comment.trim()) return
    change({ comments: [...task.comments, { author: person.id, text: comment.trim() }] })
    track('Comment Posted', { projectId })
    setComment('')
  }

  return (
    <>
      <PageHeader
        title={task.title}
        subtitle={task.status === 'done' ? 'Done' : 'Open'}
        crumbs={[
          { to: '/projects', label: 'Projects' },
          { to: `/projects/${project.id}`, label: project.name },
        ]}
      >
        {role.canEdit && task.status === 'open' && (
          <button
            type="button"
            className="button primary"
            id="task-mark-complete"
            onClick={() => {
              change({ status: 'done' })
              track('Task Completed', { projectId })
              trackProjectTasksCompleted(project, taskId, 'task_page')
            }}
          >
            Mark complete
          </button>
        )}
      </PageHeader>
      <section className="card form">
        <label>
          Assignee
          <select
            id="task-assignee"
            value={task.assignee ?? ''}
            disabled={!role.canEdit}
            onChange={(e) => {
              change({ assignee: e.target.value || null })
              track('Task Assigned', { projectId })
            }}
          >
            <option value="">Unassigned</option>
            {teammates(workspaceKey).map((mate) => (
              <option key={mate.id} value={mate.id}>
                {mate.name}
              </option>
            ))}
          </select>
        </label>
      </section>
      <section className="card">
        <h2>Comments</h2>
        <ul className="list">
          {task.comments.map((entry, index) => (
            <li key={index}>
              <strong>{personById(entry.author)?.name}</strong> {entry.text}
            </li>
          ))}
        </ul>
        {role.canEdit && (
          <form className="inline-form" onSubmit={postComment}>
            <input id="task-comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Add a comment" />
            <button type="submit" className="button" id="post-comment">
              Post comment
            </button>
          </form>
        )}
      </section>
    </>
  )
}
