import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-ankercloud">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <p className="mb-1">
              <i className="fas fa-lock me-1"></i> 
              Secure Approval System • All actions are logged and audited
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0">
              Ankercloud v2.0 • Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;