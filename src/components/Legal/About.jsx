import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './About.css';

const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Scroll-based animations
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  // Animation variants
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
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  };

  return (
    <section className="about" id="about" ref={ref}>
      <motion.div 
        className="about-container"
        style={{ opacity, scale }}
      >
        {/* Headline with scroll animation */}
        <motion.h2 
          className="about-headline"
          style={{ y }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 60 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 1,
                ease: [0.6, 0.05, 0.01, 0.9]
              }
            }
          }}
        >
          Strategy is Our <span className="highlight">Language</span>.<br />
          Growth is Our <span className="highlight">Focus</span>.
        </motion.h2>

        <motion.div 
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Our Story */}
          <motion.div 
            className="about-card"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3>Our Story</h3>
            <p className="about-text">
              Nightwake Studio was built to give businesses what they really need—clarity, consistency, and conversion. We combine creative execution with performance data to turn visibility into real growth.
            </p>
            <motion.p 
              className="story-emphasis"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              We're not here for likes. We're here for scale.
            </motion.p>
          </motion.div>

          {/* Our Approach */}
          <motion.div 
            className="about-card"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3>Our Approach</h3>
            <ul className="approach-list">
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="approach-icon">→</span>
                Strategy-first execution
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="approach-icon">→</span>
                Brand voice consistency
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="approach-icon">→</span>
                Agile & collaborative workflow
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="approach-icon">→</span>
                Weekly results, real KPIs
              </motion.li>
              <motion.li
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="approach-icon">→</span>
                Transparent communication, no fluff
              </motion.li>
            </ul>
          </motion.div>

          {/* Who We Work With */}
          <motion.div 
            className="about-card clients-card"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)"
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3>Who We Work With</h3>
            <p className="about-text clients-description">
              Startups, local businesses, creators, and global brands across India and the UAE.
            </p>
            <motion.div 
              className="client-highlight"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="about-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.p
            className="about-tagline"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            Whether you're just starting or scaling—Nightwake is ready to build with you.
          </motion.p>
          <motion.button
            className="hero__cta"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: "transparent",
              color: "#fff"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Schedule Your Free Growth Audit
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
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;