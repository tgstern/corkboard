import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { newId, useStore } from '../store.jsx'
import { track } from '../track.js'

const templates = {
  blank: { label: 'Blank', tasks: [] },
  launch: { label: 'Product launch', tasks: ['Write launch plan', 'Prepare announcement', 'Brief support team'] },
  event: { label: 'Event', tasks: ['Book venue', 'Send invitations', 'Plan agenda'] },
}

export default function NewProject() {
  const { update, role } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [template, setTemplate] = useState('blank')

  const create = (event) => {
    event.preventDefault()
    if (!name.trim()) return
    const project = {
      id: newId('p'),
      name: name.trim(),
      description: description.trim(),
      status: 'active',
      tasks: templates[template].tasks.map((title) => ({ id: newId('t'), title, assignee: null, status: 'open', comments: [] })),
    }
    update((ws) => ({ ...ws, projects: [...ws.projects, project] }))
    track('Project Created', { template })
    navigate(`/projects/${project.id}`)
  }

  if (!role.canEdit) return <p className="muted">Viewers can't create projects.</p>

  return (
    <>
      <PageHeader title="New project" crumbs={[{ to: '/projects', label: 'Projects' }]} />
      <form className="card form" onSubmit={create} id="new-project-form">
        <label>
          Project name
          <input id="new-project-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Website refresh" required />
        </label>
        <label>
          Description
          <textarea id="new-project-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
        </label>
        <fieldset>
          <legend>Start from a template</legend>
          {Object.entries(templates).map(([key, { label }]) => (
            <label key={key} className="radio">
              <input type="radio" name="template" value={key} checked={template === key} onChange={() => setTemplate(key)} id={`template-${key}`} />
              {label}
            </label>
          ))}
        </fieldset>
        <div className="form-actions">
          <button type="submit" className="button primary" id="create-project-submit">
            Create project
          </button>
        </div>
      </form>
    </>
  )
}
