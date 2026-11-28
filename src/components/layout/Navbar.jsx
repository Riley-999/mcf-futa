import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../../assets/images/logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
]

const linkClass = ({ isActive }) =>
  `text-sm py-2 border-b-2 transition-colors ${
    isActive ? 'text-white border-brand-red' : 'text-white/70 border-transparent hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-brand-navy-deep border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" aria-label="MCF FUTA home">
          <img src={logo} alt="" className="w-9 h-9" />
          <span className="font-serif text-white text-lg font-semibold">MCF FUTA</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <button
          className="md:hidden p-2 -mr-2 text-white"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M4 4l14 14M18 4L4 18" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="md:hidden border-t border-white/10 px-5 py-3" aria-label="Mobile">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `block py-3 text-base border-b border-white/5 last:border-0 ${isActive ? 'text-white' : 'text-white/70'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
