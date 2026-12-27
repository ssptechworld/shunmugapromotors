import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';

import Home from './pages/Home';
import Properties from './pages/Properties';
import Plots from './pages/Plots';
import Apartments from './pages/Apartments';
import PropertyDetails from './pages/PropertyDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquiryPropertyTitle, setEnquiryPropertyTitle] = useState('');

  const handleOpenEnquiry = (propertyTitle = '') => {
    setEnquiryPropertyTitle(propertyTitle);
    setIsEnquiryOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryOpen(false);
    setEnquiryPropertyTitle('');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-slate-50 selection:bg-amber-500 selection:text-white">
        {/* Sticky Global Navigation */}
        <Navbar onOpenEnquiry={handleOpenEnquiry} />

        {/* Page Content Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/plots" element={<Plots onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/plots/:id" element={<PropertyDetails onOpenEnquiry={handleOpenEnquiry} expectedCategory="plot" />} />
            <Route path="/apartments" element={<Apartments onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/apartments/:id" element={<PropertyDetails onOpenEnquiry={handleOpenEnquiry} expectedCategory="apartment" />} />
            <Route path="/properties" element={<Properties onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/properties/:id" element={<PropertyDetails onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/about" element={<About onOpenEnquiry={handleOpenEnquiry} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            {/* Catch-all fallback */}
            <Route path="*" element={<Home onOpenEnquiry={handleOpenEnquiry} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Global Quick Enquiry Dialog */}
        <EnquiryModal
          isOpen={isEnquiryOpen}
          onClose={handleCloseEnquiry}
          propertyTitle={enquiryPropertyTitle}
        />
      </div>
    </Router>
  );
}
