import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PACKAGES_LIST } from '../data/packages';
import TourCard from '../components/TourCard';

const TAB_CONFIG = {
  tours: { destLabel: 'Destination', dateLabel: 'Travel Date', travellerLabel: 'Travellers', submit: 'Search Tours' },
  flights: { destLabel: 'Route / Destination', dateLabel: 'Departure Date', travellerLabel: 'Passengers', submit: 'Search Flights' },
  hotels: { destLabel: 'City / Destination', dateLabel: 'Check-in Date', travellerLabel: 'Guests', submit: 'Search Hotels' },
  cars: { destLabel: 'Pickup Location', dateLabel: 'Pickup Date', travellerLabel: 'Passengers', submit: 'Search Cars' }
};

export default function HomePage({ savedSlugs, onToggleSave, onOpenEnquiry, onOpenVideo, onShowToast }) {
  const [activeTab, setActiveTab] = useState('tours');
  const [destination, setDestination] = useState('all');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2 Adults');
  const [showingAll, setShowingAll] = useState(false);
  const [filteredDest, setFilteredDest] = useState('all');

  const cfg = TAB_CONFIG[activeTab];

  const visibleTours = PACKAGES_LIST.filter((pkg) => {
    if (filteredDest !== 'all') {
      return pkg.destination === filteredDest;
    }
    return showingAll || pkg.featured;
  });

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (activeTab === 'tours') {
      setFilteredDest(destination);
      document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
      onShowToast(destination === 'all' ? 'Showing all popular tours' : `Filtered tours for ${destination}`);
    } else {
      const names = { flights: 'Flight Tickets', hotels: 'Hotel Booking', cars: 'Car Rental' };
      onOpenEnquiry(
        'Custom Itinerary',
        `${names[activeTab]} request — Destination: ${destination === 'all' ? 'Nepal' : destination}, Date: ${travelDate || 'Flexible'}, ${travellers}`
      );
    }
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <img src="/assets/images/hero-himalaya.jpg" alt="Trekker overlooking snow-capped Himalayan mountains with prayer flags" />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <p className="hero-eyebrow">EXPLORE NEPAL &amp; BEYOND</p>
          <h1 className="hero-title">Discover Amazing<br />Travel Experiences</h1>
          <p className="hero-subtitle">
            Tours &bull; Trekking &bull; Adventure &bull; Cultural <span className="desktop-only">&bull; Wellness</span>
          </p>
          <div className="hero-actions">
            <Link to="/tours" className="btn btn-orange btn-pill">
              Explore Tours
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
            </Link>
            <button type="button" className="watch-video-btn" onClick={onOpenVideo}>
              <span className="play-circle">
                <svg viewBox="0 0 20 20" fill="currentColor"><path d="M6.5 4.8a.8.8 0 0 1 1.2-.68l8.4 5.2a.8.8 0 0 1 0 1.36l-8.4 5.2a.8.8 0 0 1-1.2-.68V4.8z" /></svg>
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </section>

      {/* Floating Search Widget */}
      <section className="search-section" id="search-widget" aria-label="Trip Search">
        <div className="container">
          <div className="search-widget">
            <div className="search-tabs" role="tablist">
              {[
                { key: 'tours', desktop: 'Tour Packages', mobile: 'Tours' },
                { key: 'flights', desktop: 'Flight Tickets', mobile: 'Flights' },
                { key: 'hotels', desktop: 'Hotel Booking', mobile: 'Hotels' },
                { key: 'cars', desktop: 'Car Rental', mobile: 'Car Rental' }
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.key}
                  className={`search-tab${activeTab === t.key ? ' active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  <span className="tab-label-desktop">{t.desktop}</span>
                  <span className="tab-label-mobile">{t.mobile}</span>
                </button>
              ))}
            </div>

            <form className="search-form" onSubmit={handleSearchSubmit}>
              <div className="search-field">
                <div className="field-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </div>
                <div className="field-body">
                  <label htmlFor="searchDestination">{cfg.destLabel}</label>
                  <select id="searchDestination" value={destination} onChange={(e) => setDestination(e.target.value)}>
                    <option value="all">Where do you want to go?</option>
                    <option value="Everest">Everest Region, Nepal</option>
                    <option value="Kathmandu">Kathmandu Valley, Nepal</option>
                    <option value="Pokhara">Pokhara &amp; Annapurna, Nepal</option>
                    <option value="Bhutan">Paro &amp; Thimphu, Bhutan</option>
                    <option value="Chitwan">Chitwan National Park, Nepal</option>
                  </select>
                </div>
              </div>

              <div className="search-field">
                <div className="field-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
                </div>
                <div className="field-body">
                  <label htmlFor="searchDate">{cfg.dateLabel}</label>
                  <input type="date" id="searchDate" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} />
                </div>
              </div>

              <div className="search-field">
                <div className="field-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </div>
                <div className="field-body">
                  <label htmlFor="searchTravellers">{cfg.travellerLabel}</label>
                  <select id="searchTravellers" value={travellers} onChange={(e) => setTravellers(e.target.value)}>
                    <option value="1 Adult">1 Adult</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
                    <option value="4 Adults">4 Adults (Group)</option>
                    <option value="6+ Group">6+ Group</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-orange search-submit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                <span>{cfg.submit}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-section" id="why-us">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
              </div>
              <div className="trust-text">
                <h3 className="trust-title-desktop">Trusted Travel Partner</h3>
                <h3 className="trust-title-mobile">Trusted<br />Partner</h3>
                <p>Licensed &amp; Experienced</p>
              </div>
            </div>
            <div className="trust-item trust-order-local">
              <div className="trust-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>
              </div>
              <div className="trust-text">
                <h3 className="trust-title-desktop">Local Expert Team</h3>
                <h3 className="trust-title-mobile">Local<br />Expert</h3>
                <p>Travel with Professionals</p>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg>
              </div>
              <div className="trust-text">
                <h3 className="trust-title-desktop">24/7 Customer Support</h3>
                <h3 className="trust-title-mobile">24/7<br />Support</h3>
                <p>We are always here for you</p>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>
              </div>
              <div className="trust-text">
                <h3 className="trust-title-desktop">Best Price Guarantee</h3>
                <h3 className="trust-title-mobile">Best<br />Price</h3>
                <p>Value for Your Money</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Most Loved Tour Packages */}
      <section className="tours-section" id="tours">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">
                <span className="eyebrow-line" />
                <span>POPULAR TOURS</span>
              </div>
              <h2 className="section-title">Most Loved Tour Packages</h2>
            </div>
            <button
              type="button"
              className="view-all-link"
              onClick={() => {
                setFilteredDest('all');
                setShowingAll((prev) => !prev);
              }}
            >
              <span className="view-all-desktop">{showingAll ? 'Show Featured Tours' : 'View All Tours'}</span>
              <span className="view-all-mobile">{showingAll ? 'Show Less' : 'View All'}</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
            </button>
          </div>

          {filteredDest !== 'all' && (
            <div className="active-filter-bar">
              <span>Destination: {filteredDest} ({visibleTours.length} package{visibleTours.length === 1 ? '' : 's'})</span>
              <button type="button" className="clear-filter-btn" onClick={() => setFilteredDest('all')}>Show All</button>
            </div>
          )}

          <div className="tours-grid">
            {visibleTours.map((pkg) => (
              <TourCard
                key={pkg.slug}
                pkg={pkg}
                isSaved={savedSlugs.includes(pkg.slug)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section" id="contact-cta">
        <div className="container">
          <div className="cta-card">
            <img src="/assets/images/tour-everest.jpg" alt="" className="cta-bg-photo" aria-hidden="true" />
            <div className="cta-overlay" />
            <div className="cta-content">
              <h2>Plan Your Dream Trip<br />with Our Travel Experts</h2>
              <p>Get a customized itinerary and best price.</p>
              <div className="cta-actions">
                <button type="button" className="btn btn-orange btn-pill" onClick={() => onOpenEnquiry()}>
                  <span>Enquire Now</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
                </button>
                <a href="tel:+97714791234" className="cta-circle-btn phone" aria-label="Call HimalayaTravel">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </a>
                <a href="https://wa.me/97714791234" target="_blank" rel="noopener noreferrer" className="cta-circle-btn whatsapp" aria-label="Chat on WhatsApp">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.74-.16 1.42z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
