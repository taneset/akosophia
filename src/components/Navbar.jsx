import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to.replace('/#', '/'))

  const linkClass = (to) =>
    `relative text-sm font-semibold tracking-wide transition-colors py-1
     ${isActive(to) ? 'text-gold' : 'text-white/80 hover:text-white'}
     after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full
     after:origin-left after:scale-x-0 after:bg-gold after:transition-transform
     hover:after:scale-x-100`

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-white/10 backdrop-blur-md transition-colors
        ${scrolled ? 'bg-navy-deep/95' : 'bg-navy-deep/80'}`}
    >
      <div className="container-x flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <img src="/img/logot.png" alt="AkoSophia" className="h-9 w-auto" />
          <span className="text-xl font-extrabold tracking-tight">AkoSophia</span>
        </Link>

        <button
          className="text-2xl text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
        </button>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className={linkClass(n.to)}>
                {n.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* mobile menu */}
      {open && (
        <ul className="space-y-1 border-t border-white/10 px-6 pb-4 pt-2 lg:hidden">
          {nav.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                className={`block py-2 text-sm font-semibold ${
                  isActive(n.to) ? 'text-gold' : 'text-white/85'
                }`}
              >
                {n.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
