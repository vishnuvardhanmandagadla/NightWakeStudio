import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGlobe, FaPhone, FaMapMarkerAlt, FaUser, FaBuilding, FaMobileAlt, FaLink,FaWhatsapp } from 'react-icons/fa';
import { BsArrowRightShort } from 'react-icons/bs';
import { MdOutlineMarkEmailRead, MdMessage } from 'react-icons/md';
import { ref, push } from 'firebase/database';
import { database } from "../config/firebaseConfig";
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    website: '',
    service: '',
    message: '',
    updates: false
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.business.trim()) errors.business = 'Business name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (!formData.service) errors.service = 'Please select a service';
    if (!formData.message.trim()) errors.message = 'Message is required';
    if (!formData.updates) errors.updates = 'You must agree to receive updates';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (formErrors[id]) {
      setFormErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const contactRef = ref(database, 'contactSubmissions');
      const submissionData = {
        ...formData,
        timestamp: new Date().toISOString()
      };

      await push(contactRef, submissionData);

      alert('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        business: '',
        email: '',
        phone: '',
        website: '',
        service: '',
        message: '',
        updates: false
      });
    } catch (error) {
      console.error("Error saving data: ", error);
      alert('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <section className="nws-contact-section" id="contact">
      <div className="nws-contact-container">
        <motion.div 
          className="nws-contact-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Header */}
          <motion.div className="nws-contact-header" variants={formVariants}>
            <p className="nws-contact-subtitle">Get in Touch</p>
            <h2 className="nws-contact-headline">
              Let's Grow Your Brand, <span className="nws-gradient-text">Together</span>
            </h2>
            <div className="nws-header-divider"></div>
          </motion.div>

          <div className="nws-contact-grid">
            {/* Contact Info */}
            <motion.div className="nws-contact-info-card" variants={formVariants}>
              <h3 className="nws-info-title">Contact Information</h3>
              <ul className="nws-contact-details">
                <li><FaEnvelope className="nws-contact-icon" /> <a href="mailto:nightwakestudio@gmail.com">nightwakestudio@gmail.com</a></li>
                <li><FaGlobe className="nws-contact-icon" /> <a href="https://nightwakestudio.com" target="_blank" rel="noopener noreferrer">nightwakestudio.com</a></li>
                <li><FaPhone className="nws-contact-icon" /> <a href="tel:+917569629197">+91-7569629197</a></li>
                <li><FaMapMarkerAlt className="nws-contact-icon" /> Based in India — Serving Brands Worldwide</li>
              </ul>
              
              <motion.div className="nws-side-cta" whileHover={{ x: 5 }}>
                <p className="nws-cta-text">Prefer a quick strategy call instead?</p>
                <a 
                  href="https://wa.me/917569629197" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="nws-btn nws-btn-outline"
                >
                  <FaWhatsapp className="nws-whatsapp-icon" />
                  <span>Book Your 15-Min Session</span>
                  <BsArrowRightShort className="nws-arrow-icon" />
                </a>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.form 
              className="nws-contact-form" 
              onSubmit={handleSubmit} 
              variants={containerVariants}
            >
              {[ 
                { id: 'name', label: 'Full Name', type: 'text', icon: <FaUser /> },
                { id: 'business', label: 'Business Name', type: 'text', icon: <FaBuilding /> },
                { id: 'email', label: 'Email Address', type: 'email', icon: <FaEnvelope /> },
                { id: 'phone', label: 'Mobile Number', type: 'tel', icon: <FaMobileAlt /> },
                { id: 'website', label: 'Website (optional)', type: 'url', icon: <FaLink /> }
              ].map(({ id, label, type, icon }) => (
                <motion.div key={id} className="nws-form-group" variants={formVariants}>
                  <div className="nws-input-icon">{icon}</div>
                  <input 
                    type={type} 
                    id={id}
                    className={`nws-form-input ${formErrors[id] ? 'nws-input-error' : ''}`}
                    required={id !== 'website'} 
                    placeholder=" "
                    value={formData[id]} 
                    onChange={handleChange}
                  />
                  <label htmlFor={id} className="nws-input-label">{label}</label>
                  {formErrors[id] && <span className="nws-error-message">{formErrors[id]}</span>}
                </motion.div>
              ))}

              <motion.div className="nws-form-group" variants={formVariants}>
                <div className="nws-input-icon"><FaBuilding /></div>
                <select 
                  id="service"
                  className={`nws-form-select ${formErrors.service ? 'nws-input-error' : ''}`}
                  required
                  value={formData.service} 
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Service</option>
                  <option value="SEO">SEO</option>
                  <option value="SMM">Social Media Marketing</option>
                  <option value="Ads">Paid Advertising</option>
                  <option value="Website">Website Development</option>
                  <option value="LinkedIn">LinkedIn Growth</option>
                  <option value="PR">Content & PR</option>
                  <option value="Partnership" className="nws-partnership-option">Begin Partnership</option>
                  <option value="Other">Other</option>
                </select>
                {formErrors.service && <span className="nws-error-message">{formErrors.service}</span>}
              </motion.div>

              <motion.div className="nws-form-group" variants={formVariants}>
                <div className="nws-input-icon"><MdMessage /></div>
                <textarea 
                  id="message"
                  className={`nws-form-textarea ${formErrors.message ? 'nws-input-error' : ''}`}
                  rows="4"
                  required
                  placeholder=" "
                  value={formData.message} 
                  onChange={handleChange}
                ></textarea>
                <label htmlFor="message" className="nws-input-label">How Can We Help You?</label>
                {formErrors.message && <span className="nws-error-message">{formErrors.message}</span>}
              </motion.div>

              <motion.div 
                className={`nws-form-checkbox ${formErrors.updates ? 'nws-checkbox-error' : ''}`} 
                variants={formVariants}
              >
                <input 
                  type="checkbox" 
                  id="updates" 
                  className="nws-checkbox-input"
                  checked={formData.updates} 
                  onChange={handleChange} 
                />
                <label htmlFor="updates" className="nws-checkbox-label">
                  <MdOutlineMarkEmailRead className="nws-checkbox-icon" /> 
                  I agree to receive updates from Nightwake Studio
                </label>
                {formErrors.updates && <span className="nws-error-message">{formErrors.updates}</span>}
              </motion.div>

              <motion.button 
                type="submit" 
                className="nws-btn nws-btn-primary"
                whileHover={{ scale: 1.02 }} 
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <BsArrowRightShort className="nws-arrow-icon" />
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;