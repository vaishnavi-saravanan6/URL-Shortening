import { ArrowUpRight, Link2, Menu, X } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar page-container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Linkly home" onClick={closeMenu}>
          <span className="brand-mark"><Link2 size={19} strokeWidth={2.5} /></span>
          <span>linkly<span className="brand-period">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#dashboard" onClick={closeMenu}>Dashboard</a>
          </div>
          <a className="button button-dark nav-cta" href="#shorten" onClick={closeMenu}>
            Get started <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
