import React, { useEffect, useRef } from 'react';
import './About.css';
import clientPhoto from '../assets/client_photo.png';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.about-anim');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="about-section" id="about-us" ref={sectionRef}>
      <div className="container">
        
        <div className="about-layout">
          <div className="about-image-column about-anim">
            <div className="about-image-frame">
              <img src={clientPhoto} alt="SSherbs Client" className="about-image" />
            </div>
            
            <div className="aesthetic-badge-circle rotating">
              <svg viewBox="0 0 100 100" width="120" height="120">
                <defs>
                  <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fontSize="11" fill="currentColor" letterSpacing="3.5">
                  <textPath href="#circle">
                    ESTABLISHED 2026 • PREMIUM HERBAL • 
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

          <div className="about-content-column about-anim" style={{transitionDelay: '0.2s'}}>
            <div className="glass-card">
              <span className="about-subtitle">The Vision</span>
              <h2 className="about-title">Radiance, <br/><i className="text-accent">Redefined.</i></h2>
              <div className="about-text">
                <p>At SSherbs, we offer high-quality skincare and haircare products for real results.</p>
                <p>Our products are carefully selected to suit different skin and hair needs.</p>
                <p>We focus on safety, authenticity, and a seamless shopping experience.</p>
                <p>Our goal is to help you look good and feel confident every day.</p>
              </div>
              <div className="founder-signoff">
                <span className="founder-cursive">S.S.</span>
                <span className="founder-title">Founder</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
