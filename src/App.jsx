import { useState, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import { EnquiryModal, VideoModal } from './components/Modals';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import DestinationsPage from './pages/DestinationsPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PackageDetailPage from './pages/PackageDetailPage';

export default function App() {
  const [savedSlugs, setSavedSlugs] = useState([]);
  const [enquiryState, setEnquiryState] = useState({ open: false, pkg: 'Custom Itinerary', notes: '' });
  const [videoOpen, setVideoOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(null);

  function showToast(msg) {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 3200);
  }

  function handleToggleSave(slug, title) {
    setSavedSlugs((prev) => {
      const exists = prev.includes(slug);
      showToast(exists ? `Removed "${title}" from wishlist` : `Saved "${title}" to your wishlist`);
      return exists ? prev.filter((s) => s !== slug) : [...prev, slug];
    });
  }

  function openEnquiry(pkg = 'Custom Itinerary', notes = '') {
    setEnquiryState({ open: true, pkg, notes });
  }

  return (
    <BrowserRouter>
      <Navbar onOpenEnquiry={openEnquiry} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              savedSlugs={savedSlugs}
              onToggleSave={handleToggleSave}
              onOpenEnquiry={openEnquiry}
              onOpenVideo={() => setVideoOpen(true)}
              onShowToast={showToast}
            />
          }
        />
        <Route path="/tours" element={<ToursPage savedSlugs={savedSlugs} onToggleSave={handleToggleSave} />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage onShowToast={showToast} />} />
        <Route path="/package/:slug" element={<PackageDetailPage onShowToast={showToast} />} />
      </Routes>
      <Footer />
      <MobileBottomNav onOpenEnquiry={openEnquiry} />

      <EnquiryModal
        isOpen={enquiryState.open}
        initialPackage={enquiryState.pkg}
        initialNotes={enquiryState.notes}
        onClose={() => setEnquiryState((prev) => ({ ...prev, open: false }))}
        onShowToast={showToast}
      />
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        onPlanTrip={() => openEnquiry()}
      />
      <div className={`toast${toastMsg ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </BrowserRouter>
  );
}
