import { Link } from 'react-router-dom';

export default function ServicesPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Services</span>
          </nav>
          <h1 className="page-banner-title">Complete Travel Services</h1>
          <p className="page-banner-sub">End-to-end logistics handled by our Kathmandu desk—from mountain flights to private vehicles.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container">
          <div className="services-grid">
            <article className="service-card">
              <h3>Custom Tour &amp; Trekking Packages</h3>
              <p>Tailored itineraries ranging from NPR 18,000 getaways to NPR 30,00,000 luxury helicopter &amp; private expedition charters.</p>
              <Link to="/tours" className="view-all-link">Browse Packages &rarr;</Link>
            </article>

            <article className="service-card">
              <h3>Domestic &amp; International Flights</h3>
              <p>Confirmed seats on Lukla, Pokhara, Jomsom, and Paro routes as well as international connections with flexible rebooking.</p>
              <Link to="/contact" className="view-all-link">Request Flight Quote &rarr;</Link>
            </article>

            <article className="service-card">
              <h3>Boutique &amp; Heritage Hotel Booking</h3>
              <p>Handpicked 3-star to 5-star stays in Thamel, Lakeside Pokhara, Chitwan eco-lodges, and Bhutanese heritage resorts.</p>
              <Link to="/contact" className="view-all-link">Check Availability &rarr;</Link>
            </article>

            <article className="service-card">
              <h3>Private Car, Van &amp; 4x4 Jeep Rental</h3>
              <p>Well-maintained air-conditioned sedans, HiAce tourist vans, and 4WD Scorpios with experienced mountain drivers.</p>
              <Link to="/contact" className="view-all-link">Book Vehicle &rarr;</Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
