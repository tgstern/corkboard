import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useStore } from './store.jsx'
import { workspaces } from './people.js'

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/import', label: 'Import' },
  { to: '/reports', label: 'Reports' },
  { to: '/assistant', label: 'Ask Pip' },
  { to: '/settings', label: 'Settings' },
]

export function Shell() {
  const { person, role, signOut } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link to="/" className="brand" id="brand-home">
          <span className="brand-pins" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Corkboard
        </Link>
        <nav aria-label="Main">
          {nav.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className="nav-link" id={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <p className="workspace-chip">{workspaces[person.workspace].name}</p>
      </aside>
      <div className="main">
        <header className="topbar">
          {role.canEdit && (
            <Link to="/projects/new" className="button primary" id="topbar-new-project">
              New project
            </Link>
          )}
          <div className="user-menu">
            <button type="button" id="user-chip" className="avatar" onClick={() => setMenuOpen((open) => !open)}>
              {person.initials}
            </button>
            {menuOpen && (
              <div className="menu" role="menu">
                <p className="menu-title">
                  {person.name}
                  <span>{role.label}</span>
                </p>
                <button type="button" role="menuitem" onClick={() => navigate('/sign-in')}>
                  Switch person
                </button>
                <button type="button" role="menuitem" onClick={signOut}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function PageHeader({ title, subtitle, children, crumbs = [] }) {
  return (
    <div className="page-header">
      {crumbs.length > 0 && (
        <p className="crumbs">
          {crumbs.map(({ to, label }) => (
            <span key={to}>
              <Link to={to}>{label}</Link> /{' '}
            </span>
          ))}
        </p>
      )}
      <div className="page-header-row">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        <div className="actions">{children}</div>
      </div>
    </div>
  )
}
