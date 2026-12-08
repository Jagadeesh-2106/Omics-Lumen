import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Dna, Menu, X } from 'lucide-react'
import { allNavigation, type NavigationItem } from '../routes/navigation'

function NavigationLinks({
  className,
  onNavigate,
}: {
  className: string
  onNavigate?: () => void
}) {
  return (
    <>
      {allNavigation.map(({ label, path, icon: Icon }: NavigationItem) => (
        <NavLink
          className={className}
          end={path === '/'}
          key={path}
          onClick={onNavigate}
          to={path}
        >
          <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </>
  )
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="topbar">
      <Link aria-label="Omics Lumen home" className="brand" to="/">
        <span aria-hidden="true" className="brand-mark"><Dna size={19} strokeWidth={1.8} /></span>
        <span className="brand-name">OMICS <strong>LUMEN</strong></span>
      </Link>
      <div className="topbar-context">Research workspace</div>
      <nav aria-label="Primary navigation" className="topbar-nav">
        <NavigationLinks className="topbar-link" />
      </nav>
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        ref={menuButtonRef}
        type="button"
      >
        {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
      </button>
      <nav
        aria-label="Mobile navigation"
        className={`mobile-nav${isMenuOpen ? ' is-open' : ''}`}
        hidden={!isMenuOpen}
        id="mobile-navigation"
      >
        <NavigationLinks
          className="mobile-nav-link"
          onNavigate={() => setIsMenuOpen(false)}
        />
      </nav>
    </header>
  )
}