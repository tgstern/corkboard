export const workspaces = {
  northwind: { id: 'northwind-studio', name: 'Northwind Studio', plan: 'Team' },
  harbor: { id: 'harbor-labs', name: 'Harbor Labs', plan: 'Business' },
  fresh: { id: 'fresh-start-co', name: 'Fresh Start Co.', plan: 'Trial' },
}

export const people = [
  {
    id: 'maya',
    name: 'Maya Chen',
    initials: 'MC',
    title: 'Operations Lead',
    role: 'admin',
    workspace: 'northwind',
    email: 'maya.chen@northwind.test',
    blurb: 'Workspace admin. Invites teammates, connects integrations, configures SSO.',
  },
  {
    id: 'theo',
    name: 'Theo Ramirez',
    initials: 'TR',
    title: 'Project Lead',
    role: 'lead',
    workspace: 'northwind',
    email: 'theo.ramirez@northwind.test',
    blurb: 'Runs projects day to day: creates projects, assigns tasks, closes them out.',
  },
  {
    id: 'ines',
    name: 'Ines Okafor',
    initials: 'IO',
    title: 'Designer',
    role: 'member',
    workspace: 'harbor',
    email: 'ines.okafor@harbor.test',
    blurb: 'Contributor in Harbor Labs. Works tasks assigned to her.',
  },
  {
    id: 'sam',
    name: 'Sam Patel',
    initials: 'SP',
    title: 'Founder',
    role: 'admin',
    workspace: 'fresh',
    email: 'sam.patel@freshstart.test',
    blurb: 'Brand-new admin in a trial workspace with no projects yet.',
  },
  {
    id: 'rowan',
    name: 'Rowan Blake',
    initials: 'RB',
    title: 'Stakeholder',
    role: 'viewer',
    workspace: 'harbor',
    email: 'rowan.blake@harbor.test',
    blurb: 'Read-only. Sees reports and projects, cannot change them.',
  },
]

export const roles = {
  admin: { label: 'Admin', canEdit: true, canAdminister: true },
  lead: { label: 'Project lead', canEdit: true, canAdminister: false },
  member: { label: 'Contributor', canEdit: true, canAdminister: false },
  viewer: { label: 'Viewer', canEdit: false, canAdminister: false },
}

export function personById(id) {
  return people.find((person) => person.id === id) ?? null
}

export function teammates(workspaceKey) {
  return people.filter((person) => person.workspace === workspaceKey)
}

export function sessionIdentity(person) {
  if (!person) return { visitor: { id: '' }, account: { id: '' } }
  const workspace = workspaces[person.workspace]
  return {
    visitor: {
      id: person.id,
      email: person.email,
      full_name: person.name,
      role: person.role,
      title: person.title,
      workspace: person.workspace,
    },
    account: { id: workspace.id, name: workspace.name, plan: workspace.plan },
  }
}
