import React, { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only run on desktop
    if (window.innerWidth <= 1024) return;

    let requestRef;
    let mouseX = -100;
    let mouseY = -100;
    
    // For smooth trailing ring
    let ringX = -100;
    let ringY = -100;

    const updateCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot updates instantly
      const dot = document.querySelector('.cursor-dot');
      if (dot) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const animateRing = () => {
      const ring = document.querySelector('.cursor-ring');
      if (ring) {
        // LERP for smooth pull
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      requestRef = requestAnimationFrame(animateRing);
    };

    const handleMouseOver = (e) => {
      const interactiveElements = ['a', 'button', 'input'];
      const tagName = e.target.tagName.toLowerCase();
      
      if (
        interactiveElements.includes(tagName) ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('product-card')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', handleMouseOver);
    requestRef = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(requestRef);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" />
      <div className={`cursor-ring ${isHovering ? 'hovering' : ''}`} />
    </>
  );
};

export default CustomCursor;
