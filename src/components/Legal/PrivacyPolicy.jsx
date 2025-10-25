import React from 'react';
import './LegalPage.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-header">
        <h1>Privacy Policy</h1>
        <p className="effective-date">Effective Date: June 26, 2025</p>
      </div>
      
      <div className="legal-content">
        <p className="intro">
          Nightwake Studio ("we", "us", or "our") is committed to protecting your privacy. 
          This Privacy Policy outlines how we collect, use, and safeguard your information 
          when you visit our website, nightwakestudio.com.
        </p>

        <section className="legal-section">
          <h2>1. Information We Collect</h2>
          <ul>
            <li>
              <strong>Personal Data:</strong> Name, email, business name, phone number (via forms).
            </li>
            <li>
              <strong>Usage Data:</strong> Pages visited, browser type, time spent (via Google Analytics).
            </li>
            <li>
              <strong>Cookies:</strong> We use cookies to analyze traffic and improve user experience.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To respond to inquiries and deliver services</li>
            <li>To send promotional content (only if opted-in)</li>
            <li>To monitor website performance and optimize user experience</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Sharing Your Information</h2>
          <p>
            We do not sell or share your personal data with third parties, except:
          </p>
          <ul>
            <li>With tools like Google Analytics, Meta Pixel (anonymous data)</li>
            <li>With service providers (e.g., form processors) under confidentiality</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Your Rights</h2>
          <p>
            You can request access, correction, or deletion of your data by emailing: 
            <a href="mailto:nightwakestudio@gmail.com">nightwakestudio@gmail.com</a>
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Data Security</h2>
          <p>
            We implement encryption and access controls to protect your data.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. Updates</h2>
          <p>
            We may update this policy. Please review periodically.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;