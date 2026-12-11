import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';

export default function Header({ site }) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!site) return null;

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-hours">
            <span>{site.topBar.hoursLabel}</span>
            <strong>{site.topBar.hoursValue}</strong>
          </div>
          <ul className="topbar-links">
            {site.topBar.links.map((item) => (
              <li key={item.label}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container header-main">
        <Link to="/" className="brand-logo" aria-label={site.agencyName}>
          <img src={site.logo} alt={site.agencyName} />
        </Link>

        <a href={site.primaryPhoneHref} className="header-phone">
          <Phone size={16} />
          <span>{site.headerPhones}</span>
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav className={`nav-bar ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="container">
          <ul className="nav-list">
            {site.navigation.map((item) => (
              <li key={item.label} className="nav-item">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    {item.children && <ChevronDown size={14} />}
                  </NavLink>
                )}

                {item.children && (
                  <ul className="nav-dropdown">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMenuOpen(false)}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
