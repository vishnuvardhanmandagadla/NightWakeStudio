import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiShare2, FiDollarSign, FiCode, FiLinkedin, FiEdit } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './WhatWeDo.css';

const WhatWeDo = () => {
  const [showAllServices, setShowAllServices] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const services = [
    { icon: <FiSearch size={24} />, name: "Search Engine Optimization (SEO)" },
    { icon: <FiShare2 size={24} />, name: "Social Media Marketing (SMM)" },
    { icon: <FiDollarSign size={24} />, name: "Pay-Per-Click (PPC) Advertising" },
    { icon: <FiCode size={24} />, name: "Website & App Development" },
    { icon: <FiLinkedin size={24} />, name: "LinkedIn Growth Strategy" },
    { icon: <FiEdit size={24} />, name: "Content Marketing & Online PR" }
  ];

  const displayedServices = isMobile && !showAllServices ? services.slice(0, 3) : services;

  return (
    <section className="what-we-do" id="services">
      <div className="what-we-do__container">
        {/* Eyebrow Section Header */}
        <motion.div 
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="eyebrow-text">What We Do</span>
        </motion.div>
        
        <motion.h2 
          className="what-we-do__headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          A <span className="highlight">Full-Stack</span> Growth Engine for Modern Brands.
        </motion.h2>
        
        <motion.p 
          className="what-we-do__subheadline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          From local businesses to scaling startups—we create custom strategies that drive real impact.
        </motion.p>
        
        <div className="what-we-do__services">
          <ul className="services-grid">
            <AnimatePresence>
              {displayedServices.map((service, index) => (
                <motion.li 
                  key={index}
                  className="service-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="service-icon">
                    {service.icon}
                  </div>
                  <h3>{service.name}</h3>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>

        {isMobile && !showAllServices && (
          <motion.button
            className="show-more-button"
            onClick={() => setShowAllServices(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Show More Services
          </motion.button>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.button
            className="explore-button"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 8px 24px rgba(139, 92, 246, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="/services" className="explore-link">
              Explore Our Services
              <motion.span 
                className="arrow"
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut"
                }}
              >
                →
              </motion.span>
            </Link>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeDo;