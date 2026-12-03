import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar({ onOpenEnquiry }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="HimalayaTravel Home">
          <svg className="brand-logo" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 34L19 11L29 25L37 15L52 34H4Z" fill="#0F294A" />
            <path d="M19 11L23 18L19 20L15 17L19 11Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M37 15L41 21L37 23L33 20L37 15Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M6 34C18 24 34 14 54 11" stroke="#E05618" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M56.5 6.5L50 10.5L53 11.5L52 14.5L54.5 12L57.5 13L59 7.5L56.5 6.5Z" fill="#E05618" />
          </svg>
          <div className="brand-text">
            <span className="brand-name">
              <span className="navy">Himalaya</span>
              <span className="orange">Travel</span>
            </span>
            <span className="brand-tagline">Tours &amp; Travels</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
          <div className="nav-dropdown">
            <NavLink to="/tours" className={({ isActive }) => `nav-link dropdown-trigger${isActive ? ' active' : ''}`}>
              Tours
              <svg className="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </NavLink>
            <div className="dropdown-menu">
              <Link to="/tours?category=Trekking">Trekking &amp; Hiking</Link>
              <Link to="/tours?category=Cultural">Cultural Tours</Link>
              <Link to="/tours?category=Leisure">Leisure &amp; Wildlife</Link>
              <Link to="/tours?category=International">International Packages</Link>
            </div>
          </div>
          <div className="nav-dropdown">
            <NavLink to="/destinations" className={({ isActive }) => `nav-link dropdown-trigger${isActive ? ' active' : ''}`}>
              Destinations
              <svg className="chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </NavLink>
            <div className="dropdown-menu">
              <Link to="/package/everest-base-camp-trek">Everest Region</Link>
              <Link to="/package/kathmandu-valley-tour">Kathmandu Valley</Link>
              <Link to="/package/pokhara-getaway">Pokhara &amp; Annapurna</Link>
              <Link to="/package/bhutan-tour-package">Bhutan</Link>
            </div>
          </div>
          <NavLink to="/services" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Services</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>About Us</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Contact</NavLink>
        </nav>

        <div className="header-actions">
          <a href="tel:+97714791234" className="phone-pill">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            <span>+977 1-4791234</span>
          </a>
          <button type="button" className="btn btn-navy" onClick={() => onOpenEnquiry()}>
            Enquire Now
          </button>
        </div>

        <div className="mobile-header-actions">
          <a href="tel:+97714791234" className="mobile-phone-circle" aria-label="Call +977 1-4791234">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          </a>
          <button
            type="button"
            className="hamburger-btn"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${drawerOpen ? ' open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="mobile-drawer-links">
          <Link to="/" className="drawer-link" onClick={() => setDrawerOpen(false)}>Home</Link>
          <Link to="/tours" className="drawer-link" onClick={() => setDrawerOpen(false)}>Tour Packages</Link>
          <Link to="/destinations" className="drawer-link" onClick={() => setDrawerOpen(false)}>Destinations</Link>
          <Link to="/services" className="drawer-link" onClick={() => setDrawerOpen(false)}>Services</Link>
          <Link to="/about" className="drawer-link" onClick={() => setDrawerOpen(false)}>About Us</Link>
          <Link to="/contact" className="drawer-link" onClick={() => setDrawerOpen(false)}>Contact</Link>
        </div>
        <div className="mobile-drawer-footer">
          <a href="tel:+97714791234" className="phone-pill full">+977 1-4791234</a>
          <button
            type="button"
            className="btn btn-orange full"
            onClick={() => {
              setDrawerOpen(false);
              onOpenEnquiry();
            }}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </header>
  );
}
