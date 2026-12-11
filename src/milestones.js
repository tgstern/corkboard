import { workspaces } from './people.js'
import { track } from './track.js'

const SETUP_TRACKED_KEY = 'corkboard.setupCompletedTracked'
const setupTrackedThisSession = new Set()

// The three items of the Home setup checklist, keyed by the step name sent to Pendo.
const setupSteps = (ws) => ({
  invite_teammate: ws.invites.length > 0,
  connect_slack: Boolean(ws.integrations.slack),
  configure_sso: Boolean(ws.security.sso),
})

function setupAlreadyTracked(workspaceKey) {
  if (setupTrackedThisSession.has(workspaceKey)) return true
  try {
    return JSON.parse(localStorage.getItem(SETUP_TRACKED_KEY) ?? '[]').includes(workspaceKey)
  } catch {
    return false
  }
}

function markSetupTracked(workspaceKey) {
  setupTrackedThisSession.add(workspaceKey)
  try {
    const tracked = JSON.parse(localStorage.getItem(SETUP_TRACKED_KEY) ?? '[]')
    localStorage.setItem(SETUP_TRACKED_KEY, JSON.stringify([...tracked, workspaceKey]))
  } catch {
    // Storage is unavailable; the in-memory guard still prevents repeats this session.
  }
}

// Fires workspace_setup_completed once per workspace, when a change finishes the last
// open item of the Home setup checklist (invite a teammate, connect Slack, configure SSO).
export function trackSetupCompleted(workspaceKey, before, after) {
  const stepsBefore = setupSteps(before)
  const stepsAfter = setupSteps(after)
  const doneBefore = Object.values(stepsBefore).every(Boolean)
  const doneAfter = Object.values(stepsAfter).every(Boolean)
  if (doneBefore || !doneAfter || setupAlreadyTracked(workspaceKey)) return
  markSetupTracked(workspaceKey)
  track('workspace_setup_completed', {
    lastStepCompleted: Object.keys(stepsAfter).find((step) => !stepsBefore[step]),
    plan: workspaces[workspaceKey]?.plan,
    stepsCompleted: Object.keys(stepsAfter).length,
  })
}

// Fires project_all_tasks_completed when marking taskId complete leaves the project
// with no open tasks. source is 'board' or 'task_page'.
export function trackProjectTasksCompleted(project, taskId, source) {
  const task = project.tasks.find(({ id }) => id === taskId)
  if (task?.status !== 'open') return
  if (project.tasks.some(({ id, status }) => id !== taskId && status === 'open')) return
  track('project_all_tasks_completed', { projectId: project.id, taskCount: project.tasks.length, source })
}
