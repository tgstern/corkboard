import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../shell.jsx'
import { track } from '../track.js'
import { parseCsv, sampleCsv, writeDraft } from '../importDraft.js'

export default function ImportUpload() {
  const navigate = useNavigate()
  const [text, setText] = useState('')

  const upload = (event) => {
    event.preventDefault()
    const parsed = parseCsv(text || sampleCsv)
    writeDraft({ ...parsed, mapping: {} })
    track('Import Started', { rows: parsed.rows.length })
    navigate('/import/map')
  }

  return (
    <>
      <PageHeader title="Import from CSV" subtitle="Step 1 of 3: upload your spreadsheet." />
      <form className="card form" onSubmit={upload} id="import-upload-form">
        <label>
          Paste CSV
          <textarea id="import-csv" rows={8} value={text} onChange={(e) => setText(e.target.value)} placeholder={sampleCsv} />
        </label>
        <p className="muted small">Leave it empty to use the sample file.</p>
        <div className="form-actions">
          <button type="submit" className="button primary" id="import-upload-submit">
            Upload file
          </button>
        </div>
      </form>
    </>
  )
}
