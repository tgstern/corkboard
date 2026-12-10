import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { personById, roles, sessionIdentity } from './people.js'

const SESSION_KEY = 'corkboard.session'
const DATA_KEY = 'corkboard.data'

let counter = Date.now()
export const newId = (prefix) => `${prefix}-${(counter++).toString(36)}`

const seed = {
  northwind: {
    projects: [
      {
        id: 'p-website',
        name: 'Website refresh',
        description: 'New homepage, pricing page and signup flow.',
        status: 'active',
        tasks: [
          { id: 't-1', title: 'Audit current pages', assignee: 'theo', status: 'done', comments: [] },
          { id: 't-2', title: 'Draft homepage copy', assignee: 'maya', status: 'open', comments: [] },
          { id: 't-3', title: 'Build pricing table', assignee: null, status: 'open', comments: [] },
        ],
      },
      {
        id: 'p-offsite',
        name: 'Spring offsite',
        description: 'Venue, agenda and travel for the team offsite.',
        status: 'active',
        tasks: [{ id: 't-4', title: 'Shortlist venues', assignee: 'theo', status: 'open', comments: [] }],
      },
    ],
    rules: [{ id: 'r-1', name: 'Notify lead when a task is overdue', trigger: 'task-overdue', action: 'notify-lead' }],
    invites: [],
    integrations: { slack: false, github: false, calendar: true },
    security: { sso: false, auditLog: false, twoFactor: true },
  },
  harbor: {
    projects: [
      {
        id: 'p-research',
        name: 'Customer research',
        description: 'Interview twelve customers about onboarding.',
        status: 'active',
        tasks: [{ id: 't-5', title: 'Write interview guide', assignee: 'ines', status: 'open', comments: [] }],
      },
    ],
    rules: [],
    invites: [],
    integrations: { slack: true, github: false, calendar: false },
    security: { sso: false, auditLog: false, twoFactor: false },
  },
  fresh: {
    projects: [],
    rules: [],
    invites: [],
    integrations: { slack: false, github: false, calendar: false },
    security: { sso: false, auditLog: false, twoFactor: false },
  },
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function identifyPerson(person) {
  if (!person) return
  const { visitor, account } = sessionIdentity(person)
  window.pendo?.identify({ visitor: { ...visitor, title: person.title, accountId: account.id }, account })
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [personId, setPersonId] = useState(() => load(SESSION_KEY, null))
  const [data, setData] = useState(() => load(DATA_KEY, seed))

  // Identify a session restored from localStorage once on load. signIn identifies new sign-ins.
  useEffect(() => {
    identifyPerson(personById(personId))
  }, [])

  useEffect(() => localStorage.setItem(SESSION_KEY, JSON.stringify(personId)), [personId])
  useEffect(() => localStorage.setItem(DATA_KEY, JSON.stringify(data)), [data])

  const person = personById(personId)
  const workspaceKey = person?.workspace ?? null

  const update = useCallback(
    (change) => {
      if (!workspaceKey) return
      setData((current) => ({ ...current, [workspaceKey]: change(current[workspaceKey]) }))
    },
    [workspaceKey],
  )

  const value = useMemo(
    () => ({
      person,
      role: person ? roles[person.role] : null,
      workspaceKey,
      workspace: workspaceKey ? data[workspaceKey] : null,
      signIn: (id) => {
        identifyPerson(personById(id))
        setPersonId(id)
      },
      signOut: () => {
        window.pendo?.clearSession?.()
        setPersonId(null)
      },
      update,
      resetDemo: () => setData(seed),
    }),
    [person, workspaceKey, data, update],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}

export function useProject(projectId) {
  const { workspace, update } = useStore()
  const project = workspace?.projects.find(({ id }) => id === projectId) ?? null
  const updateProject = (change) =>
    update((ws) => ({ ...ws, projects: ws.projects.map((p) => (p.id === projectId ? change(p) : p)) }))
  return { project, updateProject }
}
