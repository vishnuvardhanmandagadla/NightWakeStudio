import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <h1 className="hero-title">
            Strategy is Our <span className="highlight">Language</span>
          </h1>
          <p className="hero-subtitle">
            Growth is Our <span className="highlight">Focus</span>
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="about-container">
        {/* Our Story */}
        <motion.section 
          className="about-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">🪶 Our Story</h2>
          <div className="section-content">
            <p>
              At Nightwake Studio, we believe brands grow best when strategy meets soul.
            </p>
            <p>
              What started as a small creative side project has now evolved into a full-service 
              performance-driven marketing studio helping businesses across India and the UAE scale with purpose.
            </p>
            <p>
              We saw too many brands chasing trends, wasting money on inconsistent content, 
              and getting lost in the digital crowd.
            </p>
            <p>
              So we built Nightwake to do the opposite — to bring clarity, consistency, 
              and conversion back into focus.
            </p>
            <p className="emphasis">
              We're not here for likes. We're here to build long-term results.
            </p>
          </div>
        </motion.section>

        {/* What We Do Best */}
        <motion.section 
          className="about-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h2 className="section-title">💼 What We Do Best</h2>
          <div className="section-content">
            <p>
              Nightwake Studio merges creative content, smart strategy, and AI-powered 
              systems to drive real business growth.
            </p>
            <p>
              Whether you're launching a brand, building an audience, or scaling your offers — 
              we work with you to make your marketing work smarter, faster, and better.
            </p>
          </div>
        </motion.section>

        {/* Our Approach */}
        <motion.section 
          className="about-section approach-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="section-title">✅ Our Approach</h2>
          <div className="approach-list">
            {[
              "🎯 Strategy-first execution – everything starts with a plan",
              "🧬 Consistent brand voice – across every post, page, and ad",
              "🛠 Agile collaboration – built for speed and results",
              "📊 Weekly reports & real KPIs – no vanity metrics",
              "🗣 Transparent communication – always honest, no fluff"
            ].map((item, index) => (
              <motion.div
                key={index}
                className="approach-item"
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="arrow">→</span>
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Who We Work With */}
        <motion.section 
          className="about-section clients-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="section-title">👥 Who We Work With</h2>
          <div className="section-content">
            <p>
              We collaborate with:
            </p>
            <ul className="clients-list">
              <li>Startups looking to launch with impact</li>
              <li>D2C & e-commerce brands scaling across India</li>
              <li>Fitness professionals & local businesses building trust and visibility</li>
              <li>Cafés and lifestyle brands in Dubai who want to stand out visually</li>
              <li>Consultants and creators looking to grow their personal brand</li>
            </ul>
            <p>
              Whether you're just starting out or ready to scale — we'll meet you where you are 
              and help take you where you want to go.
            </p>
          </div>
        </motion.section>

        {/* Our Mission */}
        <motion.section 
          className="about-section mission-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="section-title">🎯 Our Mission</h2>
          <div className="section-content">
            <p>
              To become the most performance-focused creative agency for growing brands in 
              India and the UAE — using strategy, content, and automation that actually works.
            </p>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div 
          className="about-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="cta-text">
           "Let’s take your brand to the next level — with strategy, speed, and style"
          </p>
          <Link 
            to="/contact" 
            className="cta-button"
          >
            Schedule Your Free Growth Audit
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default About;