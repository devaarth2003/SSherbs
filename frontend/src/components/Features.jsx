import React, { useEffect, useRef } from 'react';
import './Features.css';

const features = [
  {
    title: 'Purely Botanical',
    description: 'Sourced directly from nature, free from synthetic additives and harsh chemicals.',
    number: '01'
  },
  {
    title: 'Cruelty Free',
    description: 'We love animals. Our products are only ever tested on willing human participants.',
    number: '02'
  },
  {
    title: 'GMP Certified',
    description: 'Manufactured in state-of-the-art facilities adhering to the highest global standards.',
    number: '03'
  },
  {
    title: 'Consciously Made',
    description: 'Safe and gentle formulations suitable for all hair and skin types.',
    number: '04'
  }
];

const Features = () => {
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
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.feature-anim');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="features-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="features-banner feature-anim">
          <div className="features-banner-content">
            <p className="subtitle">Our Philosophy</p>
            <h2>"We blend ancient botanical wisdom with modern science to create formulations that truly work. Experience the purity of nature."</h2>
          </div>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card feature-anim" style={{transitionDelay: `${index * 0.1}s`}} key={index}>
              <span className="feature-number">{feature.number}</span>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
