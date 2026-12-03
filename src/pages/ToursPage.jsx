import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PACKAGES_LIST } from '../data/packages';
import TourCard from '../components/TourCard';

const CATEGORIES = ['All', 'Trekking', 'Cultural', 'Leisure', 'International'];

export default function ToursPage({ savedSlugs, onToggleSave }) {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCat, setActiveCat] = useState(CATEGORIES.includes(initialCat) ? initialCat : 'All');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat)) {
      setActiveCat(cat);
    }
  }, [searchParams]);

  const filtered = PACKAGES_LIST.filter((p) => activeCat === 'All' || p.category === activeCat);

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Tour Packages</span>
          </nav>
          <h1 className="page-banner-title">All Himalayan Tour Packages</h1>
          <p className="page-banner-sub">Handcrafted trekking expeditions, cultural heritage circuits, lakeside getaways, and Bhutan journeys.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container">
          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill${activeCat === cat ? ' active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat === 'All' ? 'All Packages' : cat}
              </button>
            ))}
          </div>

          <div className="tours-grid">
            {filtered.map((pkg) => (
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
    </main>
  );
}
