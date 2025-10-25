import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiTwitter, FiInstagram, FiArrowUpRight } from 'react-icons/fi';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import logo from "/src/assets/images/logo.png";
import './Footer.css';

const Footer = () => {
  const footerLinks = [
    { name: "Home", target: "hero", route: "/" },
    { name: "Services", target: "services", route: "/services" },
    { name: "Case Studies", target: "case-studies", route: "/case-studies" },
    { name: "About", target: "about", route: "/about" },
    { name: "Contact", target: "contact", route: "/contact" }
  ];

  const legalLinks = [
    { name: "Privacy Policy", url: "/privacy-policy" },
    { name: "Terms & Conditions", url: "/terms-conditions" },
    { name: "Disclaimer", url: "/disclaimer" }
  ];

  const socialLinks = [
    { platform: "LinkedIn", icon: <FiLinkedin size={20} />, url: "https://linkedin.com/company/nightwake" },
    { platform: "Twitter", icon: <FiTwitter size={20} />, url: "https://twitter.com/nightwakestudio" },
    { platform: "Instagram", icon: <FiInstagram size={20} />, url: "https://instagram.com/nightwakestudio" }
  ];

  const handleNavigation = (route, target) => {
    if (window.location.pathname === route) {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="footer">
      <div className="footer-background">
        <div className="footer-accent-gradient"></div>
      </div>
      
      <div className="footer-container">
        {/* Logo and Contact */}
        <div className="footer-header">
          <RouterLink to="/" className="logo-container">
            <motion.img 
              src={logo} 
              alt="Nightwake Studio" 
              className="footer-logo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            />
          </RouterLink>
          
          <motion.a
            href="mailto:hello@nightwake.studio"
            className="contact-email"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FiMail className="mail-icon" />
            <span>hello@nightwakestudio.com</span>
            <FiArrowUpRight className="arrow-icon" />
          </motion.a>
        </div>

        {/* Main Content */}
        <div className="footer-content">
          {/* Navigation */}
          <div className="footer-section">
            <h4 className="section-title">Explore</h4>
            <ul className="footer-links">
              {footerLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {link.route === "/" ? (
                    <ScrollLink 
                      to={link.target} 
                      smooth={true} 
                      duration={600} 
                      className="footer-link"
                    >
                      {link.name}
                    </ScrollLink>
                  ) : (
                    <RouterLink 
                      to={link.route} 
                      className="footer-link"
                      onClick={() => handleNavigation(link.route, link.target)}
                    >
                      {link.name}
                    </RouterLink>
                  )}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-section">
            <h4 className="section-title">Legal</h4>
            <ul className="footer-links">
              {legalLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <RouterLink to={link.url} className="footer-link">
                    {link.name}
                  </RouterLink>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="footer-section">
            <h4 className="section-title">Connect</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="social-icon-wrapper">
                    {social.icon}
                  </div>
                  <span>{social.platform}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Nightwake Studio. All rights reserved.
          </p>
          
          <motion.button 
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;