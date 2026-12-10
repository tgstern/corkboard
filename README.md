# corkboard

A team project planner for testing Novus's Welcome Package and other guide recommendations.
Workspaces hold projects, projects hold tasks, and an admin sets the workspace up. Every
page is reachable from a sitemap with real depth, every key action has a stable element id,
and key actions fire `pendo.track(...)` events. All names are original.

```sh
npm install
npm run dev      # http://localhost:5177
```

No Pendo snippet ships with the app, and the app never calls `pendo.identify` itself; the
install adds that. The signed-in person is `person` from `useStore()` (`StoreProvider` in
`src/store.jsx`), `null` when signed out. `sessionIdentity()` in `src/people.js` maps them
to visitor and account fields. Grep `track(` for the events.

## People

Signed-out visitors land on `/sign-in` and pick a person. **Switch person** and **Sign out**
are in the user menu (`#user-chip`). The session and each workspace's data persist in
`localStorage`; clear `corkboard.data` to reset.

| id | Who | Role | Workspace | Good for |
| --- | --- | --- | --- | --- |
| `maya` | Maya Chen | admin | Northwind Studio | Workspace setup: invites, integrations, SSO |
| `theo` | Theo Ramirez | lead | Northwind Studio | Creating projects, assigning and completing tasks |
| `ines` | Ines Okafor | member | Harbor Labs | Everyday contributor |
| `sam` | Sam Patel | admin | Fresh Start Co. | New workspace with no projects (empty states) |
| `rowan` | Rowan Blake | viewer | Harbor Labs | Read-only |

## Pages

| Path | Page | Key actions |
| --- | --- | --- |
| `/` | Home | Your tasks, active projects, setup checklist for admins |
| `/projects` | Projects | `#projects-new-project`, empty state `#projects-empty-new-project` |
| `/projects/new` | New project | `#create-project-submit` (templates: blank, launch, event) |
| `/projects/:projectId` | Project board | `#add-task-submit`, assignee select, `.mark-complete`, `#draft-tasks-with-pip`, `#archive-project` |
| `/projects/:projectId/tasks/:taskId` | Task | `#task-assignee`, `#post-comment`, `#task-mark-complete` |
| `/import` → `/import/map` → `/import/review` | CSV import | `#import-upload-submit`, `#import-map-continue`, `#finish-import` |
| `/reports` | Reports | `#export-report` |
| `/assistant` | Ask Pip, the AI assistant | `#pip-input`, `#pip-send` |
| `/settings` | Settings | Links to the four sections below |
| `/settings/workspace` → `/automations` → `/automations/new` | Automations, four levels deep | `#automations-new-rule`, `#save-rule` |
| `/settings/members` | Members (admin) | `#invite-teammate` |
| `/settings/integrations` | Integrations (admin) | `#connect-slack`, `#connect-github`, `#connect-calendar` |
| `/settings/security` | Security (admin) | `#configure-sso`, `#enable-audit-log`, `#enable-two-factor` |

## Key flows

- **Run a project:** New project → Add task → assign → Mark complete (`Task Completed`).
- **Import existing work:** Upload file → map fields → Finish import (`Import Finished`).
- **Automate follow-ups:** Settings → Workspace → Automations → New rule → Save rule (`Automation Rule Created`).
- **Set up the workspace (admin):** Invite teammate, Connect Slack, Configure SSO, Enable audit log.
- **Ask Pip:** ask a question, or draft tasks for a project from its board.
