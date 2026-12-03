import { Link } from 'react-router-dom';

export default function TourCard({ pkg, isSaved, onToggleSave }) {
  return (
    <Link to={`/package/${pkg.slug}`} className="tour-card">
      <div className="tour-image-wrap">
        <img src={pkg.heroImage} alt={pkg.title} />
        <span className="tour-badge">{pkg.category}</span>
        <button
          type="button"
          className={`wishlist-btn${isSaved ? ' saved' : ''}`}
          aria-label={`Save ${pkg.title} to wishlist`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleSave(pkg.slug, pkg.title);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className="tour-body">
        <h3 className="tour-title">{pkg.title}</h3>
        <div className="tour-footer">
          <div className="tour-meta">
            <span className="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              {pkg.days}
            </span>
            <span className="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              {pkg.country}
            </span>
          </div>
          <div className="tour-price">
            <span className="price-from">From</span>
            <span className="price-val">{pkg.priceFormatted}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
