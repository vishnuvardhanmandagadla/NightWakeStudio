import React from 'react';
import { FaMapMarkerAlt, FaChartLine, FaLinkedin, FaDumbbell, FaTshirt, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './CaseStudies.css';

const CaseStudies = () => {
  const caseStudies = [
    {
      icon: <FaMapMarkerAlt className="case-study-icon" />,
      title: "Delhi Café — Instagram + SEO",
      problem: "Low footfall, zero reach",
      strategy: "Instagram reels + GMB optimization",
      outcome: "+30% in-store visits in 3 weeks"
    },
    {
      icon: <FaChartLine className="case-study-icon" />,
      title: "D2C Skincare — PPC Funnel",
      problem: "Low ad ROI",
      strategy: "Meta ad funnel + landing page copy",
      outcome: "3.2x ROI on test budget"
    },
    {
      icon: <FaLinkedin className="case-study-icon" />,
      title: "Dubai Consultant — LinkedIn Growth",
      problem: "No brand presence",
      strategy: "Profile rewrite + 4-week content series + outreach",
      outcome: "43 leads + 3 high-ticket clients in 30 days"
    },
    {
      icon: <FaDumbbell className="case-study-icon" />,
      title: "Fitness Studio – Instagram & Funnel Strategy",
      problem: "Great content, but no client bookings",
      strategy: "Hook-based reels + lead magnet + WhatsApp funnel",
      outcome: "270% increase in inquiries in 21 days"
    },
    {
      icon: <FaTshirt className="case-study-icon" />,
      title: "E-commerce Apparel Brand – AI-Powered Content Pack",
      problem: "Inconsistent branding and poor engagement",
      strategy: "AI-generated post calendar + UGC scripts + carousel designs",
      outcome: "4x engagement + 2.5x increase in add-to-cart rate"
    },
    {
      icon: <FaCalendarAlt className="case-study-icon" />,
      title: "Dubai Event Planner – Website + SEO Audit",
      problem: "No online visibility despite quality service",
      strategy: "Local keyword research + service page revamp + SEO-ready blog",
      outcome: "1st-page Google rank for 3 keywords in 40 days"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 15px 30px rgba(139, 92, 246, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="case-studies-section">
      <div className="section-container">
        <motion.div 
          className="case-studies-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Headline */}
          <div className="case-studies-header">
            <motion.p className="section-subtitle" variants={cardVariants}>
              Proven Results
            </motion.p>
            <motion.h2 className="case-studies-headline" variants={cardVariants}>
              Concept <span className="highlight">Case Studies</span>
            </motion.h2>
            <motion.p className="section-description" variants={cardVariants}>
              (Based on Strategy Projections)
            </motion.p>
            <motion.div className="header-divider" variants={cardVariants} />
          </div>

          {/* Case Studies Grid */}
          <div className="case-studies-grid">
            {caseStudies.map((study, index) => (
              <motion.div 
                key={index}
                className="case-study-card"
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="icon-container">
                  {study.icon}
                </div>
                <h3 className="case-study-title">{study.title}</h3>
                <div className="case-study-content">
                  <p className="case-study-problem">
                    <strong>Problem:</strong> {study.problem}
                  </p>
                  <p className="case-study-strategy">
                    <strong>Strategy:</strong> {study.strategy}
                  </p>
                  <p className="case-study-outcome">
                    <strong>Outcome:</strong> {study.outcome}
                  </p>
                </div>
                <div className="case-study-glow" />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div className="case-studies-cta" variants={cardVariants}>
            <motion.p 
              className="cta-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Let's Create Your Success Story
            </motion.p>
            <Link 
              to="/contact" 
              className="cta-button"
            >
              <motion.span
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Schedule Your Free Growth Audit
              </motion.span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;