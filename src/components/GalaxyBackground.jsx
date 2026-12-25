import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../lib/themeContext';

export default function GalaxyBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating light blue balls for portfolio background
    const generated = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      size: Math.random() * 12 + 6, // 6px to 18px
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${Math.random() * 10 + 8}s`,
      drift: `${Math.random() * 80 - 40}px`,
      maxOpacity: (Math.random() * 0.18 + 0.08).toFixed(2), // softer opacity to remain readable behind text
    }));
    setParticles(generated);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    // Stars
    const stars = [];
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.2 + 0.3,
        opacity: Math.random() * 0.4 + 0.15,
        twinkle: Math.random() * 1.5,
      });
    }

    // Nebulae
    const nebulae = [
      { x: window.innerWidth * 0.2, y: window.innerHeight * 0.3, r: 300, hue: 220, op: 0.08 },
      { x: window.innerWidth * 0.8, y: window.innerHeight * 0.7, r: 250, hue: 240, op: 0.06 },
    ];

    let time = 0;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, moved: false };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = true;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      time += 0.003;

      // Nebulae
      nebulae.forEach((neb) => {
        const grad = ctx.createRadialGradient(neb.x, neb.y, 0, neb.x, neb.y, neb.r);
        grad.addColorStop(0, `hsla(${neb.hue}, 70%, 65%, ${neb.op})`);
        grad.addColorStop(0.5, `hsla(${neb.hue}, 70%, 50%, ${neb.op * 0.5})`);
        grad.addColorStop(1, `hsla(${neb.hue}, 70%, 40%, 0)`);
        ctx.fillStyle = grad;
        const offset = Math.sin(time + neb.x) * 10;
        ctx.beginPath();
        ctx.arc(neb.x + offset, neb.y + offset, neb.r * 0.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Stars with twinkle
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkle + star.x) * 0.3 + 0.7;
        ctx.fillStyle = theme === 'dark'
          ? `rgba(255, 255, 255, ${star.opacity * twinkle})`
          : `rgba(37, 99, 235, ${star.opacity * twinkle * 0.4})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Mouse interaction
      if (mouse.moved) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 60);
        grad.addColorStop(0, theme === 'dark' ? 'rgba(96, 165, 250, 0.08)' : 'rgba(37, 99, 235, 0.05)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 60, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full object-cover transition-colors duration-300 bg-slate-50 dark:bg-[#090D1A] z-0"
      />

      {/* Flowing Light Blue Balls in Main Portfolio Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-60">
        {particles.map((p) => (
          <div
            key={p.id}
            className="float-ball"
            style={{
              left: p.left,
              top: '100%',
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              '--drift': p.drift,
              '--max-opacity': p.maxOpacity,
            }}
          />
        ))}
      </div>

      {/* Aurora overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-75 transition-opacity duration-300">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[300px] bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-pink-500/5 rounded-full blur-[80px] animate-aurora" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[350px] bg-gradient-to-r from-pink-500/5 via-blue-500/5 to-yellow-500/5 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-1/3 w-[550px] h-[300px] bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-cyan-500/5 rounded-full blur-[90px] animate-aurora" style={{ animationDelay: '4s' }} />
      </div>

      {/* Soft noise texture */}
      <div className="fixed inset-0 pointer-events-none z-0 noise-overlay opacity-[0.015]" />
    </>
  );
}
