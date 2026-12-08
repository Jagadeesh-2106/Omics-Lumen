import { NavLink } from 'react-router-dom'
import { resourceNavigation, workspaceNavigation, type NavigationItem } from '../routes/navigation'

function NavigationLinks({ links }: { links: NavigationItem[] }) {
  return (
    <>
      {links.map(({ label, path, icon: Icon }) => (
        <NavLink
          className="sidebar-link"
          end={path === '/'}
          key={path}
          to={path}
        >
          <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
          {label}
        </NavLink>
      ))}
    </>
  )
}

export function Sidebar() {
  return (
    <aside aria-label="Workspace navigation" className="sidebar">
      <div className="sidebar-section">
        <p className="sidebar-heading">Workspace</p>
        <nav className="sidebar-nav">
          <NavigationLinks links={workspaceNavigation} />
        </nav>
      </div>
      <div className="sidebar-section sidebar-resources">
        <p className="sidebar-heading">Resources</p>
        <nav className="sidebar-nav">
          <NavigationLinks links={resourceNavigation} />
        </nav>
      </div>
      <div className="sidebar-note">
        <span className="status-indicator" />
        <span>Workspace ready</span>
      </div>
    </aside>
  )
}