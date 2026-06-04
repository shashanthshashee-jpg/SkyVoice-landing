import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/',          label: 'Home' },
  { to: '/aboutus',   label: 'About Us' },
  { to: '/contactus', label: 'Contact Us' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location.pathname])

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,22,40,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-18"
        style={{ height: 72 }}>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div
            className="flex items-center justify-center text-lg rounded-full"
            style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #c9a84c, #e8c97a)' }}
          >✈</div>
          <span
            className="font-display text-white font-bold text-xl tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Sky<span style={{ color: 'var(--gold)' }}>Voice</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="px-4 py-2 rounded text-sm font-medium transition-all duration-200 no-underline"
              style={{
                color: isActive(link.to) ? 'var(--gold)' : 'rgba(255,255,255,0.8)',
                borderBottom: isActive(link.to) ? '2px solid var(--gold)' : '2px solid transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contactus"
            className="ml-3 px-5 py-2.5 rounded text-sm font-semibold transition-all duration-200 no-underline hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
              color: 'var(--navy)',
            }}
          >
            Submit Feedback
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-white transition-all duration-200"
            style={{ transform: menuOpen ? 'rotate(45deg) translateY(8px)' : 'none' }} />
          <span className="block w-6 h-0.5 bg-white transition-all duration-200"
            style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 bg-white transition-all duration-200"
            style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-8px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-2"
          style={{ background: 'rgba(10,22,40,0.98)', borderTop: '1px solid rgba(201,168,76,0.15)' }}
        >
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="py-3 text-sm font-medium no-underline border-b"
              style={{
                color: isActive(link.to) ? 'var(--gold)' : 'rgba(255,255,255,0.75)',
                borderColor: 'rgba(255,255,255,0.08)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contactus"
            className="mt-2 py-3 text-center rounded text-sm font-semibold no-underline"
            style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold-light))', color: 'var(--navy)' }}
          >
            Submit Feedback
          </Link>
        </div>
      )}
    </nav>
  )
}
