import React, { useState, useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import About from './components/About';
import Products from './components/Products';
import Features from './components/Features';
import Footer from './components/Footer';
import FallingLeaves from './components/FallingLeaves';
import logoImg from './assets/ssherbs_logo.png';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-wrapper">
      <FallingLeaves />
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          <div className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </div>

          <a href="#home" className="logo">
            <img src={logoImg} alt="SSherbs Logo" />
          </a>
          
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#hair-care">Hair Care</a>
            <a href="#skin-care">Skin Care</a>
            <a href="#combos">Combos</a>
          </nav>
          
          <div className="nav-actions">
            <button className="icon-btn search-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
            <button className="icon-btn cart-btn" aria-label="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <span className="cart-badge">0</span>
            </button>
            <button className="btn-primary desktop-only">Shop Now</button>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: '80px' }}>
        <Hero />
        <Products />
        <TrustBanner />
        <About />
        <Features />
      </main>
      
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-close" onClick={() => setMobileMenuOpen(false)}>
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </div>
        <nav className="mobile-nav-links">
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)}>Collections</a>
          <a href="#about-us" onClick={() => setMobileMenuOpen(false)}>Our Journey</a>
          <button className="btn-primary" style={{marginTop: '2rem'}}>Shop Now</button>
        </nav>
      </div>
      
      <Footer />
    </div>
  )
}

export default App
