import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Hero.css';
import banner1 from '../assets/banner1.png';
import banner2 from '../assets/banner2.png';

const slides = [banner1, banner2];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const goTo = useCallback((index) => {
    setCurrent((index + slides.length) % slides.length);
  }, []);

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  // Reset and restart auto-slide on every interaction
  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4500);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

  const handlePrev = () => { prev(); resetTimer(); };
  const handleNext = () => { next(); resetTimer(); };
  const handleDot  = (i) => { goTo(i); resetTimer(); };

  return (
    <section className="hero" id="home">
      {/* Slider track */}
      <div className="hero-track-wrapper">
        <div
          className="hero-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div className="hero-slide" key={i}>
              <img src={slide} alt={`SSHerbs Banner ${i + 1}`} draggable={false} />
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button className="hero-arrow hero-arrow--prev" onClick={handlePrev} aria-label="Previous">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button className="hero-arrow hero-arrow--next" onClick={handleNext} aria-label="Next">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Dots */}
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? 'active' : ''}`}
              onClick={() => handleDot(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="hero-marquee">
        <div className="marquee-content">
          <span>REAL RESULTS • SEAMLESS SHOPPING • PURELY BOTANICAL • SAFETY FIRST • </span>
          <span>REAL RESULTS • SEAMLESS SHOPPING • PURELY BOTANICAL • SAFETY FIRST • </span>
          <span>REAL RESULTS • SEAMLESS SHOPPING • PURELY BOTANICAL • SAFETY FIRST • </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
