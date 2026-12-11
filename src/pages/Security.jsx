import { useState } from 'react'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'
import { trackSetupCompleted } from '../milestones.js'
import { track } from '../track.js'

export default function Security() {
  const { workspaceKey, workspace, update } = useStore()
  const [domain, setDomain] = useState('')
  const set = (fields, event) => {
    update((ws) => ({ ...ws, security: { ...ws.security, ...fields } }))
    track(event)
    trackSetupCompleted(workspaceKey, workspace, { ...workspace, security: { ...workspace.security, ...fields } })
  }

  return (
    <>
      <PageHeader title="Security" crumbs={[{ to: '/settings', label: 'Settings' }]} />
      <section className="card form">
        <h2>Single sign-on</h2>
        {workspace.security.sso ? (
          <p>SSO is on.</p>
        ) : (
          <>
            <label>
              Identity provider domain
              <input id="sso-domain" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="login.company.com" />
            </label>
            <button type="button" className="button primary" id="configure-sso" onClick={() => set({ sso: true }, 'SSO Configured')}>
              Configure SSO
            </button>
          </>
        )}
      </section>
      <section className="card">
        <h2>Audit log</h2>
        <p className="muted">Keep a record of who changed what.</p>
        <button
          type="button"
          className="button"
          id="enable-audit-log"
          disabled={workspace.security.auditLog}
          onClick={() => set({ auditLog: true }, 'Audit Log Enabled')}
        >
          {workspace.security.auditLog ? 'Audit log enabled' : 'Enable audit log'}
        </button>
      </section>
      <section className="card">
        <h2>Two-factor authentication</h2>
        <button
          type="button"
          className="button"
          id="enable-two-factor"
          disabled={workspace.security.twoFactor}
          onClick={() => set({ twoFactor: true }, 'Two Factor Enabled')}
        >
          {workspace.security.twoFactor ? 'Required for everyone' : 'Enable two-factor'}
        </button>
      </section>
    </>
  )
}
