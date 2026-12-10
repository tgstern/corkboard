import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { newId, useStore } from '../store.jsx'
import { track } from '../track.js'

export const triggers = {
  'task-overdue': 'a task is overdue',
  'task-completed': 'a task is completed',
  'project-created': 'a project is created',
}

export const actions = {
  'notify-lead': 'notify the project lead',
  'remind-owner': 'remind the task owner',
  'post-slack': 'post to Slack',
}

export default function NewRule() {
  const { update } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [trigger, setTrigger] = useState('task-overdue')
  const [action, setAction] = useState('remind-owner')

  const save = (event) => {
    event.preventDefault()
    update((ws) => ({ ...ws, rules: [...ws.rules, { id: newId('r'), name: name.trim() || `When ${triggers[trigger]}`, trigger, action }] }))
    track('Automation Rule Created', { trigger, action })
    navigate('/settings/workspace/automations')
  }

  return (
    <>
      <PageHeader
        title="New rule"
        crumbs={[
          { to: '/settings', label: 'Settings' },
          { to: '/settings/workspace', label: 'Workspace' },
          { to: '/settings/workspace/automations', label: 'Automations' },
        ]}
      />
      <form className="card form" onSubmit={save} id="new-rule-form">
        <label>
          Rule name
          <input id="rule-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nudge owners on overdue tasks" />
        </label>
        <label>
          When
          <select id="rule-trigger" value={trigger} onChange={(e) => setTrigger(e.target.value)}>
            {Object.entries(triggers).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Then
          <select id="rule-action" value={action} onChange={(e) => setAction(e.target.value)}>
            {Object.entries(actions).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div className="form-actions">
          <button type="submit" className="button primary" id="save-rule">
            Save rule
          </button>
        </div>
      </form>
    </>
  )
}
