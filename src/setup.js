import { workspaces } from './people.js'
import { track } from './track.js'

const COMPLETED_KEY = 'corkboard.setupCompleted'

// The admin setup checklist shown on Home. Each entry is an open item.
export function setupLeft(workspace) {
  return [
    workspace.invites.length === 0 && 'Invite a teammate',
    !workspace.integrations.slack && 'Connect Slack',
    !workspace.security.sso && 'Configure SSO',
  ].filter(Boolean)
}

function readCompleted() {
  try {
    return new Set(JSON.parse(localStorage.getItem(COMPLETED_KEY)) ?? [])
  } catch {
    return new Set()
  }
}

// Module-level guard, backed by localStorage, so the milestone fires once per workspace.
const completed = readCompleted()

// Fires workspace_setup_completed when a change finishes the last open checklist item.
export function trackSetupCompleted(workspaceKey, before, after) {
  const leftBefore = setupLeft(before)
  if (leftBefore.length === 0 || setupLeft(after).length > 0 || completed.has(workspaceKey)) return
  completed.add(workspaceKey)
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify([...completed]))
  } catch {
    // Storage is unavailable; the in-memory guard still applies for this session.
  }
  track('workspace_setup_completed', {
    lastCompletedStep: leftBefore[leftBefore.length - 1],
    inviteCount: after.invites.length,
    slackConnected: Boolean(after.integrations.slack),
    ssoConfigured: Boolean(after.security.sso),
    plan: workspaces[workspaceKey]?.plan ?? 'unknown',
  })
}
