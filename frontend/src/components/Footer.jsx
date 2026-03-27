import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="logo footer-logo">SSherbs.</h2>
            <p>Pure, organic, and potent botanical formulations for your daily care ritual. Bringing nature's best to your doorstep.</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Twitter">TW</a>
            </div>
          </div>
          
          <div className="footer-links-group">
            <h3>Shop</h3>
            <ul>
              <li><a href="#hair-care">Hair Care</a></li>
              <li><a href="#skin-care">Skin Care</a></li>
              <li><a href="#combos">Combos & Kits</a></li>
              <li><a href="#new">New Arrivals</a></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h3>Support</h3>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#shipping">Shipping & Returns</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#track">Track Order</a></li>
            </ul>
          </div>
          
          <div className="footer-newsletter">
            <h3>Stay in the Loop</h3>
            <p>Subscribe for exclusive offers, botanical tips, and 10% off your first order.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SSherbs. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
