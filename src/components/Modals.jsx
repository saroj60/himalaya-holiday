import { useState, useEffect } from 'react';
import { PACKAGES_LIST } from '../data/packages';

export function EnquiryModal({ isOpen, initialPackage, initialNotes, onClose, onShowToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pkg, setPkg] = useState(initialPackage || 'Custom Itinerary');
  const [notes, setNotes] = useState(initialNotes || '');

  useEffect(() => {
    setPkg(initialPackage || 'Custom Itinerary');
    setNotes(initialNotes || '');
  }, [initialPackage, initialNotes, isOpen]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    onShowToast(`Thank you, ${name}! Your enquiry for ${pkg} has been received.`);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    onClose();
  }

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <span className="modal-eyebrow">PLAN YOUR JOURNEY</span>
          <h3>Request a Custom Quote</h3>
          <p>Tell us your preferred dates and our Kathmandu travel experts will respond within 2 hours.</p>
        </div>
        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Full Name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aarav Sharma" required />
            </label>
            <label>
              Phone / WhatsApp
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+977 98XXXXXXXX" required />
            </label>
          </div>
          <div className="form-row">
            <label>
              Email Address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </label>
            <label>
              Interested Package
              <select value={pkg} onChange={(e) => setPkg(e.target.value)}>
                <option value="Custom Itinerary">Custom Itinerary</option>
                {PACKAGES_LIST.map((item) => (
                  <option key={item.slug} value={item.title}>{item.title} ({item.days})</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Travel Notes
            <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Preferred travel month, group size, or special requests..." />
          </label>
          <button type="submit" className="btn btn-orange btn-pill full">Send Enquiry &rarr;</button>
        </form>
      </div>
    </div>
  );
}

export function VideoModal({ isOpen, onClose, onPlanTrip }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card video-modal-card">
        <button type="button" className="modal-close" aria-label="Close video" onClick={onClose}>&times;</button>
        <h3 className="video-title">Experience the Himalayas with HimalayaTravel</h3>
        <div className="video-frame">
          <img src="/assets/images/hero-himalaya.jpg" alt="Himalayan Trekking Highlights" />
          <div className="video-caption">
            <p><strong>2026 Season Showreel:</strong> From Kathmandu's ancient temples to Everest Base Camp &amp; Paro Taktsang.</p>
            <button
              type="button"
              className="btn btn-orange btn-pill"
              onClick={() => {
                onClose();
                onPlanTrip();
              }}
            >
              Plan This Trip &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
