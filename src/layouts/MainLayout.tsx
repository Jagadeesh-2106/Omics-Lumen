import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { Sidebar } from '../components/Sidebar'

export function MainLayout() {
  const isLandingPage = useLocation().pathname === '/'

  return (
    <div className="app-shell">
      <Navbar />
      <div className={`workspace${isLandingPage ? ' landing-workspace' : ''}`}>
        <Sidebar />
        <div className="workspace-main">
          <main className="page-content">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}