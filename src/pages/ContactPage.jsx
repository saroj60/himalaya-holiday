import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ContactPage({ onShowToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onShowToast(`Thank you, ${name}! Our Kathmandu team will reply shortly.`);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  }

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>Contact</span>
          </nav>
          <h1 className="page-banner-title">Plan Your Trip With Us</h1>
          <p className="page-banner-sub">Reach our Kathmandu travel desk directly by phone, WhatsApp, or the enquiry form below.</p>
        </div>
      </section>

      <section className="tours-section">
        <div className="container contact-layout">
          <div className="contact-info-card">
            <h2>Kathmandu Office</h2>
            <p><strong>Address:</strong> Thamel Marg, Ward 26, Kathmandu 44600, Nepal</p>
            <p><strong>Phone:</strong> <a href="tel:+97714791234">+977 1-4791234</a></p>
            <p><strong>Email:</strong> <a href="mailto:info@himalayatravel.com.np">info@himalayatravel.com.np</a></p>
            <p><strong>Hours:</strong> Sun – Fri, 9:00 AM – 6:30 PM NPT (24/7 Emergency Support)</p>
            <a href="https://wa.me/97714791234" target="_blank" rel="noopener noreferrer" className="whatsapp-pill" style={{ marginTop: 12 }}>
              Chat on WhatsApp
            </a>
          </div>

          <form className="contact-form-card enquiry-form" onSubmit={handleSubmit}>
            <h2>Send a Message</h2>
            <div className="form-row">
              <label>
                Full Name
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
              </label>
              <label>
                Phone / WhatsApp
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+977 98XXXXXXXX" required />
              </label>
            </div>
            <label>
              Email Address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </label>
            <label>
              Message / Trip Request
              <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us your preferred destination, dates, and budget..." required />
            </label>
            <button type="submit" className="btn btn-orange btn-pill">Send Message &rarr;</button>
          </form>
        </div>
      </section>
    </main>
  );
}
