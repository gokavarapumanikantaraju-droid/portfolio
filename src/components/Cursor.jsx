import { useState, useEffect } from 'react';
import { useTheme } from '../lib/themeContext';

export default function Cursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOut = () => setIsVisible(false);
    const handleMouseIn = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('mouseenter', handleMouseIn);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('mouseenter', handleMouseIn);
    };
  }, [isVisible]);

  return (
    <>
      <style>{`
        body { cursor: none; }
        .cursor-none { cursor: none; }
        a, button { cursor: none; }
      `}</style>
      <div
        className="fixed top-0 left-0 w-[28px] h-[28px] rounded-full pointer-events-none z-[9999] transition-opacity duration-300"
        style={{
          transform: `translate(${mousePos.x - 14}px, ${mousePos.y - 14}px)`,
          opacity: isVisible ? 1 : 0,
          background: 'radial-gradient(circle, rgba(0,229,255,0.4) 0%, rgba(0,229,255,0) 70%)',
          boxShadow: '0 0 20px rgba(0, 229, 255, 0.5), 0 0 30px rgba(124, 79, 255, 0.3)',
        }}
      />
      <div
        className="fixed top-0 left-0 w-5 h-5 rounded-full bg-primary-cyan border-2 border-white pointer-events-none z-[9998] transition-opacity duration-300"
        style={{
          transform: `translate(${mousePos.x - 10}px, ${mousePos.y - 10}px)`,
          opacity: isVisible ? 0.8 : 0,
          border: '2px solid var(--primary-cyan)',
          background: 'var(--primary-cyan)',
        }}
      />
    </>
  );
}
