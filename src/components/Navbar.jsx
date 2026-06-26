import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/',         label: 'HOME' },
  { to: '/about',    label: 'ABOUT' },
  { to: '/programs', label: 'OUR PROGRAMS' },
  { to: '/contact',  label: 'GET IN TOUCH' },
]

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [location])

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-navy/95 backdrop-blur-md shadow-[0_1px_0_rgba(56,189,248,0.15)]'
          : 'bg-brand-navy'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-sky flex items-center justify-center font-heading text-brand-navy text-lg leading-none">
              G
            </div>
            <span className="font-heading text-2xl tracking-widest text-white">LETSGOGLOBAL</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === '/'}
                className={({ isActive }) =>
                  `relative font-mono text-xs tracking-widest group transition-colors duration-200 ${
                    isActive ? 'text-brand-sky' : 'text-white/70 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span className={`absolute -bottom-1 left-0 h-px bg-brand-sky transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Hamburger */}
          <button className="lg:hidden p-2 flex flex-col gap-1.5" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <span className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-brand-navy flex flex-col justify-center items-center gap-8 transition-all duration-500 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {links.map(({ to, label }, i) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) =>
              `font-heading text-5xl tracking-widest transition-colors duration-200 ${
                isActive ? 'text-brand-sky' : 'text-white hover:text-brand-sky'
              }`
            }
            style={{ transitionDelay: open ? `${i * 70}ms` : '0ms' }}
          >
            {label}
          </NavLink>
        ))}
      </div>

      <div className="h-16 lg:h-20" />
    </>
  )
}
