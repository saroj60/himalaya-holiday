import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <svg className="brand-logo" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 34L19 11L29 25L37 15L52 34H4Z" fill="#FFFFFF" />
              <path d="M6 34C18 24 34 14 54 11" stroke="#E05618" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M56.5 6.5L50 10.5L53 11.5L52 14.5L54.5 12L57.5 13L59 7.5L56.5 6.5Z" fill="#E05618" />
            </svg>
            <div className="brand-text">
              <span className="brand-name"><span className="white">Himalaya</span><span className="orange">Travel</span></span>
              <span className="brand-tagline light">Tours &amp; Travels</span>
            </div>
          </Link>
          <p className="footer-desc">
            Licensed Himalayan tour &amp; trekking operator based in Kathmandu. Crafting unforgettable journeys across Nepal, Bhutan, and Tibet.
          </p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/tours">Tour Packages</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Top Destinations</h4>
          <ul>
            <li><Link to="/package/everest-base-camp-trek">Everest Base Camp</Link></li>
            <li><Link to="/package/kathmandu-valley-tour">Kathmandu Valley</Link></li>
            <li><Link to="/package/pokhara-getaway">Pokhara &amp; Annapurna</Link></li>
            <li><Link to="/package/bhutan-tour-package">Bhutan Cultural Tours</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>Thamel, Kathmandu, Nepal</li>
            <li><a href="tel:+97714791234">+977 1-4791234</a></li>
            <li><a href="mailto:info@himalayatravel.com.np">info@himalayatravel.com.np</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2026 HimalayaTravel Tours &amp; Travels. All rights reserved.</p>
      </div>
    </footer>
  );
}
