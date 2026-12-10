import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Shell } from './shell.jsx'
import { useStore } from './store.jsx'
import SignIn from './pages/SignIn.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import NewProject from './pages/NewProject.jsx'
import Project from './pages/Project.jsx'
import Task from './pages/Task.jsx'
import ImportUpload from './pages/ImportUpload.jsx'
import ImportMap from './pages/ImportMap.jsx'
import ImportReview from './pages/ImportReview.jsx'
import Reports from './pages/Reports.jsx'
import Assistant from './pages/Assistant.jsx'
import Settings from './pages/Settings.jsx'
import Workspace from './pages/Workspace.jsx'
import Automations from './pages/Automations.jsx'
import NewRule from './pages/NewRule.jsx'
import Members from './pages/Members.jsx'
import Integrations from './pages/Integrations.jsx'
import Security from './pages/Security.jsx'
import NotFound from './pages/NotFound.jsx'

function RequireSignIn({ children }) {
  const { person } = useStore()
  const location = useLocation()
  if (!person) return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />
  return children
}

function RequireAdmin({ children }) {
  const { role } = useStore()
  if (!role?.canAdminister) return <Navigate to="/settings" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignIn />} />
      <Route
        element={
          <RequireSignIn>
            <Shell />
          </RequireSignIn>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/new" element={<NewProject />} />
        <Route path="/projects/:projectId" element={<Project />} />
        <Route path="/projects/:projectId/tasks/:taskId" element={<Task />} />
        <Route path="/import" element={<ImportUpload />} />
        <Route path="/import/map" element={<ImportMap />} />
        <Route path="/import/review" element={<ImportReview />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/workspace" element={<Workspace />} />
        <Route path="/settings/workspace/automations" element={<Automations />} />
        <Route path="/settings/workspace/automations/new" element={<NewRule />} />
        <Route
          path="/settings/members"
          element={
            <RequireAdmin>
              <Members />
            </RequireAdmin>
          }
        />
        <Route
          path="/settings/integrations"
          element={
            <RequireAdmin>
              <Integrations />
            </RequireAdmin>
          }
        />
        <Route
          path="/settings/security"
          element={
            <RequireAdmin>
              <Security />
            </RequireAdmin>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
