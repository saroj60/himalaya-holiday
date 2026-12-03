import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PACKAGES } from '../data/packages';

export default function PackageDetailPage({ onShowToast }) {
  const { slug } = useParams();
  const pkg = PACKAGES[slug] || PACKAGES['everest-base-camp-trek'];

  const [activeImg, setActiveImg] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [openDays, setOpenDays] = useState({ 0: true });
  const [allExpanded, setAllExpanded] = useState(false);
  const [openFaqs, setOpenFaqs] = useState({ 0: true });

  const [bookingDate, setBookingDate] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');

  const SECTIONS = [
    { id: 'overview', label: 'Trip Overview' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'description', label: 'Description' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'includes-excludes', label: 'Includes & Excludes' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'faqs', label: 'FAQs' }
  ];

  useEffect(() => {
    setActiveImg(0);
    setActiveSection('overview');
    setOpenDays({ 0: true });
    setAllExpanded(false);
    setOpenFaqs({ 0: true });
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY + 165;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToSection(id) {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const totalNPR = 'NPR ' + (pkg.priceNum * travellers).toLocaleString('en-IN');

  function toggleDay(idx) {
    setOpenDays((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  function handleExpandAll() {
    const next = !allExpanded;
    setAllExpanded(next);
    const updated = {};
    pkg.itinerary.forEach((_, idx) => {
      updated[idx] = next;
    });
    setOpenDays(updated);
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    onShowToast(`Booking request received for ${bookingName} (${pkg.title}, ${travellers} traveller${travellers === 1 ? '' : 's'})!`);
    setBookingDate('');
    setTravellers(2);
    setBookingName('');
    setBookingContact('');
  }

  const currentHero = pkg.gallery[activeImg] || { src: pkg.heroImage, alt: pkg.title };

  return (
    <main className="pkg-main">
      <section className="pkg-header-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/tours">Tour Packages</Link>
            <span>/</span>
            <span>{pkg.title}</span>
          </nav>

          <div className="pkg-title-row">
            <div>
              <div className="pkg-badges">
                <span className="tour-badge static">{pkg.category}</span>
                <span className="detail-meta-pill">{pkg.days}</span>
                <span className="detail-meta-pill">{pkg.country}</span>
              </div>
              <h1 className="pkg-title">{pkg.title}</h1>
              <p className="pkg-summary">{pkg.summary}</p>
            </div>
            <div className="pkg-quick-price">
              <span className="price-from">Starting From</span>
              <div className="price-val large">{pkg.priceFormatted}</div>
              <span className="price-per">per person</span>
            </div>
          </div>

          <div className="pkg-gallery">
            <div className="gallery-main">
              <img src={currentHero.src} alt={currentHero.alt} />
            </div>
            <div className="gallery-thumbs">
              {pkg.gallery.map((imgObj, idx) => (
                <button
                  key={imgObj.src + idx}
                  type="button"
                  className={`gallery-thumb${activeImg === idx ? ' active' : ''}`}
                  aria-label={`View image ${idx + 1}: ${imgObj.alt}`}
                  onClick={() => setActiveImg(idx)}
                >
                  <img src={imgObj.src} alt={imgObj.alt} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="pkg-subnav" aria-label="Package Sections">
        <div className="container pkg-subnav-inner">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`pkg-subnav-link${activeSection === sec.id ? ' active' : ''}`}
              onClick={() => scrollToSection(sec.id)}
            >
              {sec.label}
            </button>
          ))}
          <a href="#bookingCard" className="pkg-subnav-book">Book Now</a>
        </div>
      </nav>

      <section className="pkg-body-section">
        <div className="container pkg-layout">
          <div className="pkg-content-col">
            <div className="pkg-block" id="overview">
              <h2 className="pkg-block-title">Trip Overview</h2>
              <div className="overview-grid">
                {pkg.overview.map((item) => (
                  <div key={item.label} className="overview-tile">
                    <span className="ov-label">{item.label}</span>
                    <strong className="ov-val">{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            {pkg.highlights && pkg.highlights.length > 0 && (
              <div className="pkg-block" id="highlights">
                <h2 className="pkg-block-title">Trip Highlights</h2>
                <ul className="highlights-grid">
                  {pkg.highlights.map((hl, idx) => (
                    <li key={idx} className="highlight-item">
                      <span className="highlight-check" aria-hidden="true">&#10003;</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pkg-block" id="description">
              <h2 className="pkg-block-title">Full Description</h2>
              <div className="pkg-desc-body">
                {pkg.description.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="pkg-block" id="itinerary">
              <div className="block-header-row">
                <h2 className="pkg-block-title">Detailed Itinerary</h2>
                <button type="button" className="toggle-all-btn" onClick={handleExpandAll}>
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              </div>
              <div className="accordion-list">
                {pkg.itinerary.map((step, idx) => {
                  const isOpen = !!openDays[idx];
                  return (
                    <div key={step.day} className={`acc-item${isOpen ? ' open' : ''}`}>
                      <button type="button" className="acc-trigger" aria-expanded={isOpen} onClick={() => toggleDay(idx)}>
                        <span className="acc-head">
                          <span className="acc-day">{step.day}</span>
                          <span className="acc-title">{step.title}</span>
                        </span>
                        <span className="acc-plus">+</span>
                      </button>
                      <div className="acc-panel">
                        <p>{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pkg-block" id="includes-excludes">
              <h2 className="pkg-block-title">Cost Includes &amp; Excludes</h2>
              <div className="inc-exc-grid">
                <div className="inc-card">
                  <h3><span className="inc-icon yes">&#10003;</span> What’s Included</h3>
                  <ul>
                    {pkg.includes.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
                <div className="exc-card">
                  <h3><span className="inc-icon no">&times;</span> What’s Excluded</h3>
                  <ul>
                    {pkg.excludes.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pkg-block" id="gallery">
              <h2 className="pkg-block-title">Trip Photo Gallery</h2>
              <div className="pkg-photo-grid">
                {pkg.gallery.map((imgObj, idx) => (
                  <button
                    key={imgObj.src + idx}
                    type="button"
                    className="pkg-photo-item"
                    onClick={() => setLightboxIdx(idx)}
                  >
                    <img src={imgObj.src} alt={imgObj.alt} />
                    <span className="pkg-photo-caption">{imgObj.alt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pkg-block" id="faqs">
              <h2 className="pkg-block-title">Frequently Asked Questions</h2>
              <div className="accordion-list">
                {pkg.faqs.map((faq, idx) => {
                  const isOpen = !!openFaqs[idx];
                  return (
                    <div key={idx} className={`acc-item${isOpen ? ' open' : ''}`}>
                      <button
                        type="button"
                        className="acc-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      >
                        <span className="acc-title">{faq.q}</span>
                        <span className="acc-plus">+</span>
                      </button>
                      <div className="acc-panel">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="pkg-sidebar">
            <div className="booking-card" id="bookingCard">
              <div className="booking-card-top">
                <div>
                  <span className="price-from">Package Price</span>
                  <div className="booking-price">{pkg.priceFormatted}</div>
                </div>
                <span className="booking-badge">Best Price Guarantee</span>
              </div>

              <form className="booking-form" onSubmit={handleBookingSubmit}>
                <label>
                  Preferred Departure Date
                  <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required />
                </label>

                <label>
                  Number of Travellers
                  <select value={travellers} onChange={(e) => setTravellers(parseInt(e.target.value, 10))}>
                    <option value={1}>1 Traveller</option>
                    <option value={2}>2 Travellers</option>
                    <option value={3}>3 Travellers</option>
                    <option value={4}>4 Travellers</option>
                    <option value={5}>5 Travellers</option>
                    <option value={6}>6+ Group</option>
                  </select>
                </label>

                <div className="booking-total-row">
                  <span>Estimated Total</span>
                  <strong>{totalNPR}</strong>
                </div>

                <label>
                  Full Name
                  <input type="text" value={bookingName} onChange={(e) => setBookingName(e.target.value)} placeholder="e.g. Aarav Sharma" required />
                </label>

                <label>
                  Email or Phone / WhatsApp
                  <input type="text" value={bookingContact} onChange={(e) => setBookingContact(e.target.value)} placeholder="+977 98XXXXXXXX / email" required />
                </label>

                <button type="submit" className="btn btn-orange btn-pill full">
                  Book This Package &rarr;
                </button>
              </form>

              <div className="booking-alt-actions">
                <a href="tel:+97714791234" className="phone-pill full" style={{ justifyContent: 'center' }}>
                  <span>Call +977 1-4791234</span>
                </a>
                <a href="https://wa.me/97714791234" target="_blank" rel="noopener noreferrer" className="whatsapp-pill full">
                  Chat on WhatsApp
                </a>
              </div>

              <ul className="booking-perks">
                <li>&#10003; Free itinerary customization</li>
                <li>&#10003; No hidden fees or surcharges</li>
                <li>&#10003; 24/7 local Kathmandu support</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          className="modal-backdrop open"
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
          onClick={(e) => e.target === e.currentTarget && setLightboxIdx(null)}
        >
          <div className="lightbox-card">
            <button type="button" className="modal-close" aria-label="Close lightbox" onClick={() => setLightboxIdx(null)}>
              &times;
            </button>
            <img src={pkg.gallery[lightboxIdx].src} alt={pkg.gallery[lightboxIdx].alt} />
            <div className="lightbox-bar">
              <span>{pkg.gallery[lightboxIdx].alt}</span>
              <div className="lightbox-nav">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + pkg.gallery.length) % pkg.gallery.length)}
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % pkg.gallery.length)}
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
