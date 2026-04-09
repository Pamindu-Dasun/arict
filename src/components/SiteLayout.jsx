import { NavLink, Outlet } from 'react-router-dom';
import { useState } from 'react';
import arictLogo from '../assets/ARICT.png';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Achievement', to: '/achievement' },
  { label: 'Events', to: '/events' },
  { label: 'About Us', to: '/about-us' },
  { label: 'For You', to: '/for-you' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="brand-row">
          <div className="brand-image">
            <img src={arictLogo} alt="ARICT logo" />
          </div>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          Menu
        </button>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
          <a className="cta-btn" href="#join">
            Join the Society
          </a>
        </nav>
      </header>

      <main className="page-wrap page-enter">
        <Outlet />
      </main>
    </div>
  );
}
