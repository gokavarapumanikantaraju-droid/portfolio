import React, { useRef, useState } from 'react';

/**
 * A lightweight, zero-dependency component that adds an interactive 
 * 3D tilt effect to its children upon mouse hover.
 */
export default function Tilt({ children, className = '' }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate within the element.
    const y = e.clientY - rect.top;  // y coordinate within the element.

    const width = rect.width;
    const height = rect.height;

    // Convert coordinates to range between -0.5 and 0.5
    const xc = width / 2;
    const yc = height / 2;
    const dx = (x - xc) / xc;
    const dy = (y - yc) / yc;

    // Maximum tilt angles (degrees)
    const maxTiltX = 10;
    const maxTiltY = 10;

    const tiltX = -dy * maxTiltX;
    const tiltY = dx * maxTiltY;

    setStyle({
      transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
