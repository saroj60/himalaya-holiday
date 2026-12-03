import { Link } from 'react-router-dom';

const DESTINATIONS = [
  {
    tag: 'Nepal • Khumbu',
    title: 'Everest Region',
    img: '/assets/images/tour-everest.jpg',
    desc: 'Home to Mount Everest, Namche Bazaar, and Tengboche Monastery. Best visited March–May & September–November.',
    slug: 'everest-base-camp-trek',
    cta: 'Explore Everest Trek'
  },
  {
    tag: 'Nepal • Heritage',
    title: 'Kathmandu Valley',
    img: '/assets/images/tour-kathmandu.jpg',
    desc: 'Seven UNESCO World Heritage sites, Boudhanath Stupa, Patan & Bhaktapur Durbar Squares, and Nagarkot sunrises.',
    slug: 'kathmandu-valley-tour',
    cta: 'View Valley Tour'
  },
  {
    tag: 'Nepal • Lakes & Peaks',
    title: 'Pokhara & Annapurna',
    img: '/assets/images/tour-pokhara.jpg',
    desc: 'Mirror-calm Phewa Lake, Sarangkot dawn vistas, and the gateway to the Annapurna Base Camp Sanctuary.',
    slug: 'pokhara-getaway',
    cta: 'Explore Pokhara'
  },
  {
    tag: 'International • Bhutan',
    title: 'Paro & Thimphu, Bhutan',
    img: '/assets/images/tour-bhutan.jpg',
    desc: 'Cliffside Tiger’s Nest Monastery, Dochula Pass, and centuries-old dzongs in the Land of the Thunder Dragon.',
    slug: 'bhutan-tour-package',
    cta: 'View Bhutan Tour'
  }
];

export default function DestinationsPage() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Destinations</span>
          </nav>
          <h1 className="page-banner-title">Explore Nepal &amp; Beyond</h1>
          <p className="page-banner-sub">From high-altitude Sherpa trails to tranquil lakes and sacred Himalayan kingdoms.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container">
          <div className="dest-grid">
            {DESTINATIONS.map((d) => (
              <article key={d.slug} className="dest-card">
                <img src={d.img} alt={d.title} />
                <div className="dest-body">
                  <span className="dest-tag">{d.tag}</span>
                  <h2>{d.title}</h2>
                  <p>{d.desc}</p>
                  <Link to={`/package/${d.slug}`} className="btn btn-orange btn-pill">{d.cta} &rarr;</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
