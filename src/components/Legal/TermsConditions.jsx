import React from 'react';
import { Link } from 'react-router-dom';
import './LegalPage.css';

const TermsConditions = () => {
  return (
    <div className="legal-page">
      <div className="legal-header">
        <h1>Terms & Conditions</h1>
        <p className="effective-date">Effective Date: June 26, 2025</p>
      </div>
      
      <div className="legal-content">
        <p className="intro">
          By accessing our website, you agree to these Terms & Conditions. 
          If you do not agree, please do not use the site.
        </p>

        <section className="legal-section">
          <h2>1. Intellectual Property</h2>
          <p>
            All content on this website—including text, logos, graphics, and design—is 
            the property of Nightwake Studio and protected by copyright laws.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Use of Services</h2>
          <ul>
            <li>You agree not to use our website for unlawful purposes.</li>
            <li>
              You must not republish or resell our website content or services without permission.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Limitation of Liability</h2>
          <p>
            Nightwake Studio is not liable for any indirect or consequential losses 
            arising from use of the website or services.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Governing Law</h2>
          <p>
            These terms are governed by the laws of India. Any disputes will be subject 
            to jurisdiction in [Your City], India.
          </p>
        </section>

        <div className="legal-footer">
          <Link to="/" className="back-home">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;