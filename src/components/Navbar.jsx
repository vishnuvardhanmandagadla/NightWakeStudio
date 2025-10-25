import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaUserShield } from 'react-icons/fa'; 
import logo from "/src/assets/images/logo1.png";
import './Navbar.css';

const Navbar = () => {
  const [navHidden, setNavHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavHidden(true);
      } else {
        setNavHidden(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className={`nav ${navHidden ? 'hidden' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            <img src={logo} alt="Nightwake Studio Logo" className="logo-img" />
            <span className="logo-text">Nightwake <span className="logo-highlight">Studio</span></span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
          <Link to="/case-studies" className={`nav-link ${location.pathname === '/case-studies' ? 'active' : ''}`}>Case Studies</Link>
          <Link to="/blog" className={`nav-link ${location.pathname === '/blog' ? 'active' : ''}`}>Blog</Link>
          <Link to="/contact" className="nav-link nav-link--highlight">Contact Us</Link>
          <Link 
            to="/admin" 
            className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
            aria-label="Admin dashboard"
          >
            <FaUserShield className="admin-icon" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-button ${mobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`mobile-nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/services" className={`mobile-nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
          <Link to="/case-studies" className={`mobile-nav-link ${location.pathname === '/case-studies' ? 'active' : ''}`}>Case Studies</Link>
          <Link to="/blog" className={`mobile-nav-link ${location.pathname === '/blog' ? 'active' : ''}`}>Blog</Link>
          <Link to="/contact" className="mobile-nav-link mobile-nav-link--highlight">Contact Us</Link>
          <Link 
            to="/admin" 
            className={`mobile-nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
            aria-label="Admin dashboard"
          >
            <FaUserShield className="admin-icon" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;