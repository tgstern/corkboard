import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { readDraft, writeDraft } from '../importDraft.js'

const fields = [
  { key: 'title', label: 'Task title' },
  { key: 'owner', label: 'Owner' },
  { key: 'project', label: 'Project' },
]

export default function ImportMap() {
  const navigate = useNavigate()
  const draft = readDraft()
  const [mapping, setMapping] = useState(() => ({
    title: draft?.columns[0] ?? '',
    owner: draft?.columns[1] ?? '',
    project: draft?.columns[2] ?? '',
  }))

  if (!draft) return <Navigate to="/import" replace />

  const next = (event) => {
    event.preventDefault()
    writeDraft({ ...draft, mapping })
    navigate('/import/review')
  }

  return (
    <>
      <PageHeader title="Map fields" subtitle="Step 2 of 3: match your columns to Corkboard fields." crumbs={[{ to: '/import', label: 'Import' }]} />
      <form className="card form" onSubmit={next} id="import-map-form">
        {fields.map(({ key, label }) => (
          <label key={key}>
            {label}
            <select id={`map-${key}`} value={mapping[key]} onChange={(e) => setMapping({ ...mapping, [key]: e.target.value })}>
              <option value="">Don't import</option>
              {draft.columns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </select>
          </label>
        ))}
        <div className="form-actions">
          <button type="submit" className="button primary" id="import-map-continue">
            Continue to review
          </button>
        </div>
      </form>
    </>
  )
}
