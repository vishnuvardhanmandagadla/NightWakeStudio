import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero__gradient-bg"></div>
      <div className="hero__corner-decor hero__corner-decor--tl"></div>
      <div className="hero__corner-decor hero__corner-decor--tr"></div>
      <div className="hero__corner-decor hero__corner-decor--bl"></div>
      <div className="hero__corner-decor hero__corner-decor--br"></div>
      
      <div className="hero__content">
        <div className="hero__badge">
          <span>Nightwake Studio</span>
          <div className="hero__badge-accent"></div>
        </div>
        
        {/* Single line heading with inline gradient text */}
        <h1 className="hero__headline">
          Where Strategy <span className="hero__accent">Never Sleeps</span>
        </h1>
        
        <p className="hero__subheadline">
          Nightwake Studio crafts tailored digital solutions that drive measurable growth. 
          Our strategic approach combines cutting-edge SEO, targeted social campaigns, 
          and conversion-focused content to elevate your brand.
        </p>
        
        <p className="hero__tagline">Empowering Growth, Day or Night.</p>
        
        {/* Buttons side by side */}
        <div className="hero__buttons">
          <Link to="/contact" className="hero__cta hero__cta--primary">
            <span>Schedule Your Free Growth Audit</span>
            <svg className="hero__cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          
          <Link to="/contact" className="hero__cta hero__cta--secondary">
            <span>Begin Partnership</span>
            <svg className="hero__cta-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;