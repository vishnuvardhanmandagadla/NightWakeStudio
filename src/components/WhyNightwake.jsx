import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiBarChart2, FiLayers, FiCheckCircle, FiDatabase } from 'react-icons/fi';
import './WhyNightwake.css';

const WhyNightwake = () => {
  const differentiators = [
    {
      icon: <FiTrendingUp size={24} />,
      text: "Strategy-first execution across every touchpoint"
    },
    {
      icon: <FiBarChart2 size={24} />,
      text: "Clear KPIs, weekly reports, no fluff"
    },
    {
      icon: <FiLayers size={24} />,
      text: "Systems designed to scale with your business"
    },
    {
      icon: <FiCheckCircle size={24} />,
      text: "Results that compound—not just impress"
    },
    {
      icon: <FiDatabase size={24} />,
      text: "Powered by data: Google Analytics, Meta Insights, LinkedIn KPIs"
    }
  ];

  return (
    <section className="why-nightwake">
      <div className="cyber-grid"></div>
      <div className="particle-field"></div>
      
      <div className="content-container">
        <motion.div 
          className="header-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="eyebrow">WHY NIGHTWAKE</div>
          <h2>
            <span className="text-gradient">We Don't Sell Services.</span>
            <br />
            We Build Growth Engines.
          </h2>
          <div className="header-line"></div>
        </motion.div>

        <div className="differentiators-grid">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="card-glow"></div>
              <div className="card-icon">
                {item.icon}
              </div>
              <p>{item.text}</p>
              <div className="card-line"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="closing-statement"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="tech-pill">OUR APPROACH</div>
          <p>
            We're not an agency that just posts.<br />
            We partner with brands to scale intelligently.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyNightwake;