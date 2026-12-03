import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>About Us</span>
          </nav>
          <h1 className="page-banner-title">Local Experts. Authentic Journeys.</h1>
          <p className="page-banner-sub">Founded in Thamel, Kathmandu, HimalayaTravel connects travellers with the heart of Nepal and Bhutan.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container about-grid">
          <div className="about-copy">
            <h2>Who We Are</h2>
            <p>
              HimalayaTravel is a government-licensed tour and trekking operator headquartered in Kathmandu. For over a decade, our team of Sherpa mountain leaders, cultural historians, and logistics coordinators has guided solo explorers, families, and private groups safely across the Himalayas.
            </p>
            <p>
              Whether you are looking for a 3-day Pokhara lakeside retreat starting at NPR 18,000 or a bespoke multi-week helicopter and luxury lodge expedition up to NPR 30,00,000, we handle every permit, flight, and stay with transparent pricing and 24/7 local care.
            </p>
            <div className="about-stats">
              <div className="stat-tile"><strong>12+ Years</strong><span>Himalayan Experience</span></div>
              <div className="stat-tile"><strong>4,800+</strong><span>Happy Travellers</span></div>
              <div className="stat-tile"><strong>100%</strong><span>Licensed Local Guides</span></div>
            </div>
          </div>
          <div className="about-photo">
            <img src="/assets/images/hero-himalaya.jpg" alt="HimalayaTravel mountain guide overlooking peaks" />
          </div>
        </div>
      </section>
    </main>
  );
}
