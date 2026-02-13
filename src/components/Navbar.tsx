import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1"/>
                <stop offset="100%" stopColor="#8b5cf6"/>
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#logo-grad)"/>
            <path d="M9 8h14a1 1 0 011 1v14a1 1 0 01-1 1H9a1 1 0 01-1-1V9a1 1 0 011-1zm2 4v2h10v-2H11zm0 4v2h7v-2h-7zm0 4v2h10v-2H11z" fill="white" opacity="0.95"/>
          </svg>
          Invoice<span className="gradient-text">Flow</span>
        </Link>

        <ul className="navbar-links" style={mobileOpen ? { display: 'flex', flexDirection: 'column', position: 'absolute', top: '100%', left: 0, right: 0, background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)', padding: '24px', gap: '16px', borderBottom: '1px solid var(--border-color)' } : {}}>
          {isHome ? (
            <>
              <li><a href="#features" onClick={() => setMobileOpen(false)}>Features</a></li>
              <li><a href="#pricing" onClick={() => setMobileOpen(false)}>Pricing</a></li>
              <li><a href="#testimonials" onClick={() => setMobileOpen(false)}>Reviews</a></li>
            </>
          ) : (
            <>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/#features">Features</Link></li>
              <li><Link to="/#pricing">Pricing</Link></li>
            </>
          )}
          <li><Link to="/generator" onClick={() => setMobileOpen(false)}>Try Demo</Link></li>
        </ul>

        <div className="navbar-actions">
          <Link to="/generator" className="btn btn-secondary btn-sm">Log In</Link>
          <Link to="/generator" className="btn btn-primary btn-sm">Start Free</Link>
          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
