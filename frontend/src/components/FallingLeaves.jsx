import React from 'react';
import './FallingLeaves.css';

const FallingLeaves = () => {
  const leaves = Array.from({ length: 8 }).map((_, i) => {
    const left = Math.random() * 100;
    const animationDuration = 10 + Math.random() * 15;
    const animationDelay = Math.random() * 15;
    const scale = 0.4 + Math.random() * 0.8;
    
    return (
      <div 
        key={i} 
        className="leaf-container"
        style={{
          left: `${left}%`,
          animationDuration: `${animationDuration}s`,
          animationDelay: `-${animationDelay}s`,
          transform: `scale(${scale})`
        }}
      >
        <svg viewBox="0 0 24 24" className="leaf" fill="currentColor">
           <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22l1-2.3A4.49,4.49 0 0,0 8,20C19,20 22,3 22,3c0,0 -2.06,4.06 -5,5Z"/>
        </svg>
      </div>
    );
  });

  return (
    <div className="leaves-overlay">
      {leaves}
    </div>
  );
};

export default FallingLeaves;
