import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './CTASection.css';

const CTASection = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const handleContactRedirect = () => {
    navigate('/contact');
  };

  return (
    <section className="cta-section">
      <div className="section">
        <motion.div 
          className="cta-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2 
            className="cta-headline"
            variants={itemVariants}
          >
            Your Brand Deserves <span className="gradient-text">Smart Growth.</span>
          </motion.h2>
          
          <motion.p 
            className="cta-subhead"
            variants={itemVariants}
          >
            Let's plan a strategy that works for you.
          </motion.p>
          
          <motion.div 
            className="cta-buttons"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <button 
                onClick={handleContactRedirect}
                className="btn btn-primary"
              >
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-content"
                >
                  Schedule Your Free Growth Audit <FiArrowRight className="btn-icon" />
                </motion.span>
              </button>
            </motion.div>
            <motion.div variants={itemVariants}>
              <button 
                onClick={handleContactRedirect}
                className="btn btn-outline"
              >
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-content"
                >
                  <FiMail className="btn-icon" /> Contact Us
                </motion.span>
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;