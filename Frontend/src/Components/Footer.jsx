import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-3">
            <h5><img src="/WhatsApp Image 2025-07-08 at 15.42.25_ca44b33c.jpg" alt="logo" width="75" /></h5>
            <p>Empowering communities through open data and transparent governance.</p>
          </div>
          <div className="col-md-3">
            <h6>Resources</h6>
            <ul className="list-unstyled">
              <li><Link to="/data-catalog" className="text-light text-decoration-none">Data Catalog</Link></li>
              <li><a href="#" className="text-light text-decoration-none">API Documentation</a></li>
              <li><a href="#" className="text-light text-decoration-none">Tutorials</a></li>
              <li><a href="#" className="text-light text-decoration-none">FAQ</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6>Community</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Forum</a></li>
              <li><a href="#" className="text-light text-decoration-none">Blog</a></li>
              <li><a href="#" className="text-light text-decoration-none">Events</a></li>
              <li><a href="#" className="text-light text-decoration-none">Support</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6>Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Privacy Policy</a></li>
              <li><a href="#" className="text-light text-decoration-none">Terms of Service</a></li>
              <li><a href="#" className="text-light text-decoration-none">License</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-4 small">&copy; 2024 People First. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;