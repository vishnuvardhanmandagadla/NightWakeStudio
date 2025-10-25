import React from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiSmartphone, FiDollarSign, FiCode, FiLinkedin, FiEdit } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FiSearch size={24} />,
      title: "Search Engine Optimization (SEO)",
      subhead: "Organic growth through technical & content optimization",
      features: [
        "Comprehensive site audits",
        "Keyword strategy & mapping",
        "Technical optimization",
        "Content performance enhancement",
        "Local & global ranking strategies"
      ]
    },
    {
      icon: <FiSmartphone size={24} />,
      title: "Social Media Marketing (SMM)",
      subhead: "Platform-specific strategies for authentic engagement",
      features: [
        "Platform-specific content strategy",
        "Community growth & management",
        "Influencer partnership programs",
        "Performance analytics & optimization",
        "Paid social campaign management"
      ]
    },
    {
      icon: <FiDollarSign size={24} />,
      title: "Pay-Per-Click Advertising (PPC)",
      subhead: "Precision-targeted campaigns that convert",
      features: [
        "Google Ads management",
        "Meta advertising campaigns",
        "Conversion rate optimization",
        "Retargeting strategies",
        "Performance analytics & reporting"
      ]
    },
    {
      icon: <FiCode size={24} />,
      title: "Website & App Development",
      subhead: "High-performance digital experiences",
      features: [
        "Conversion-optimized design",
        "Mobile-first development",
        "E-commerce solutions",
        "CMS implementation",
        "Ongoing maintenance & support"
      ]
    },
    {
      icon: <FiLinkedin size={24} />,
      title: "LinkedIn Growth Strategy",
      subhead: "B2B lead generation through strategic networking",
      features: [
        "Profile optimization",
        "Content strategy",
        "Connection sequencing",
        "Thought leadership development",
        "Lead generation campaigns"
      ]
    },
    {
      icon: <FiEdit size={24} />,
      title: "Content Marketing & Online PR",
      subhead: "Authority-building through strategic content",
      features: [
        "Editorial calendar development",
        "SEO-optimized content creation",
        "Guest posting strategy",
        "Press outreach & placement",
        "Performance tracking"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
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
    }
  };

  return (
    <section className="services" id="services">
      <div className="services__container">
        <motion.div
          className="services__header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="services__subtitle">Our Services</p>
          <h2 className="services__headline">
            Growth, Engineered from <span className="highlight">Every Angle</span>
          </h2>
          <div className="header-divider"></div>
        </motion.div>
        
        <motion.p 
          className="services__intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          We offer six core services that work together to build your digital momentum—layer by layer.
        </motion.p>

        <motion.div 
          className="services__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card"
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px -10px rgba(139, 92, 246, 0.3)"
              }}
            >
              <div className="service-card__icon">
                {service.icon}
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__subhead">{service.subhead}</p>
              <ul className="service-card__features">
                {service.features.map((feature, i) => (
                  <motion.li 
                    key={i}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="services__cta-container"
        >
          <Link 
            to="/contact" 
            className="services__cta"
          >
            <motion.span
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Schedule Your Free Growth Audit
            </motion.span>
           
              <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;