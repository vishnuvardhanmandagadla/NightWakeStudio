import React from 'react';
import './LegalPage.css';

const Disclaimer = () => {
  return (
    <div className="legal-page">
      <div className="legal-header">
        <h1>Disclaimer</h1>
        <p className="effective-date">Effective Date: June 26, 2025</p>
      </div>
      
      <div className="legal-content">
        <section className="legal-section">
          <p>
            All case studies, growth metrics, or client results mentioned on this site 
            are based on internal strategy models or past outcomes. Individual results may vary.
          </p>
          <p>
            Nightwake Studio does not guarantee specific outcomes (e.g., page 1 rankings, ROI) 
            as they depend on market variables, client effort, and budget.
          </p>
          <p>
            This website does not offer legal or financial advice.
          </p>
          <p>
            By using this website, you agree to these terms.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Disclaimer;