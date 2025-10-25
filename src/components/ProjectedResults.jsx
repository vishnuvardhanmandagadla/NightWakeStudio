import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiDollarSign, FiAward, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { getDatabase, ref, onValue } from 'firebase/database';

import { database } from "../config/firebaseConfig";

import './ProjectedResults.css';

const ProjectedResults = () => {
  const [counted, setCounted] = useState(false);
  const [yearsExp, setYearsExp] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [retention, setRetention] = useState(0);

  const [targets, setTargets] = useState({
    yearsExp: 0,
    projects: 0,
    clients: 0,
    retention: 0
  });

  const metrics = [
    {
      icon: <FiTrendingUp size={24} />,
      text: "30% Instagram engagement in 14 days (based on pilot-ready stack)"
    },
    {
      icon: <FiDollarSign size={24} />,
      text: "3.2x ROI on PPC using launch funnel structure"
    },
    {
      icon: <FiAward size={24} />,
      text: "Page 1 ranking in 3 weeks for local SEO"
    },
    {
      icon: <FiUsers size={24} />,
      text: "40+ B2B leads from LinkedIn outreach in 1 month"
    }
  ];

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

  const metricVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const statsVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  useEffect(() => {
  const countersRef = ref(database, 'projectCounters/'); 
  onValue(countersRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      setTargets({
        yearsExp: data.yearsExp || 0,
        projects: data.projects || 0,
        clients: data.clients || 0,
        retention: data.retention || 0
      });
    }
  });
}, []);


  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('results');
      if (element && !counted) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && rect.bottom >= 0) {
          setCounted(true);
          animateCounter(setYearsExp, targets.yearsExp, 2000);
          animateCounter(setProjects, targets.projects, 2000);
          animateCounter(setClients, targets.clients, 2000);
          animateCounter(setRetention, targets.retention, 2000);
        }
      }
    };

    const animateCounter = (setter, target, duration) => {
      let start = null;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        setter(Math.floor(progress * target));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [counted, targets]);

  return (
    <section className="projected-results" id="results">
      <div className="projected-results__container">
        <motion.h2 
          className="projected-results__headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          Growth That <span className="highlight">Speaks</span> for Itself.
        </motion.h2>
        
        <motion.ul 
          className="projected-results__metrics"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {metrics.map((metric, index) => (
            <motion.li 
              key={index}
              className="metric-item"
              variants={metricVariants}
              whileHover={{ x: 5 }}
            >
              <div className="metric-icon">{metric.icon}</div>
              <span>{metric.text}</span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div 
          className="stats-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          <motion.div className="stat-box" variants={statsVariants}>
            <div className="stat-number">{yearsExp}+</div>
            <div className="stat-label">Years Experience</div>
          </motion.div>
          <motion.div className="stat-box" variants={statsVariants}>
            <div className="stat-number">{projects}+</div>
            <div className="stat-label">Projects Delivered</div>
          </motion.div>
          <motion.div className="stat-box" variants={statsVariants}>
            <div className="stat-number">{clients}+</div>
            <div className="stat-label">Satisfied Clients</div>
          </motion.div>
          <motion.div className="stat-box" variants={statsVariants}>
            <div className="stat-number">{retention}%</div>
            <div className="stat-label">Client Retention</div>
          </motion.div>
        </motion.div>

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
            <Link to="/contact" className="explore-link">
              Let's Build Your Strategy
              <motion.span 
                className="arrow"
                animate={{ x: [0, 5, 0] }}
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

export default ProjectedResults;
