import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';

// Page Components
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import WhyNightwake from './components/WhyNightwake';
import ProjectedResults from './components/ProjectedResults';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import CaseStudies from './components/CaseStudies';
import CTASection from './components/CTASection';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost'; // New component

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Legal Pages
import PrivacyPolicy from './components/Legal/PrivacyPolicy';
import TermsConditions from './components/Legal/TermsConditions';
import Disclaimer from './components/Legal/Disclaimer';

// Admin Components
import AdminDashboard from './components/Admin/AdminDashboard';
import AdminLogin from './components/Admin/AdminLogin';

// Utility
import ScrollToTop from './components/ScrollToTop';

const Home = () => (
  <>
    <Hero />
    <WhatWeDo />
    <WhyNightwake />
    <ProjectedResults />
    <CTASection />
  </>
);

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />

            {/* Legal */}
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/disclaimer" element={<Disclaimer />} />

            {/* Admin Auth */}
            <Route path="/admin-login" element={<AdminLogin setIsAdmin={setIsAdmin} />} />
            <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/admin-login" />} />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div className="not-found text-center p-10">
                  <h1 className="text-3xl font-bold mb-4">404 - Page Not Found</h1>
                  <Link to="/" className="text-purple-500 underline">
                    Return to Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;