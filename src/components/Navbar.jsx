import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'site-header--solid' : ''}`}>
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label="Wanderlust Travel home">
          <span>W</span>
          Wanderlust Travel
        </Link>

        <nav className={`site-nav ${open ? 'site-nav--open' : ''}`} aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
              to={link.path}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link className="button button--primary site-nav__cta" to="/contact" onClick={() => setOpen(false)}>
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

export default Navbar

