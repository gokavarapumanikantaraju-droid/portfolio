import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../lib/themeContext';

export default function GalaxyBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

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

    const width = canvas.width;
    const height = canvas.height;

    // Stars
    const stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        twinkle: Math.random() * 2,
      });
    }

    // Nebulae
    const nebulae = [
      { x: width * 0.2, y: height * 0.3, r: 300, hue: 190, op: 0.15 },
      { x: width * 0.8, y: height * 0.7, r: 250, hue: 250, op: 0.12 },
      { x: width * 0.5, y: height * 0.15, r: 350, hue: 170, op: 0.1 },
    ];

    let time = 0;
    const mouse = { x: width / 2, y: height / 2, moved: false };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.005;

      // Nebulae
      nebulae.forEach((neb) => {
        const grad = ctx.createRadialGradient(neb.x, neb.y, 0, neb.x, neb.y, neb.r);
        grad.addColorStop(0, `hsla(${neb.hue}, 70%, 65%, ${neb.op})`);
        grad.addColorStop(0.5, `hsla(${neb.hue}, 70%, 50%, ${neb.op * 0.6})`);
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
          : `rgba(0, 100, 255, ${star.opacity * twinkle * 0.5})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Mouse interaction — subtle warp ripple
      if (mouse.moved) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 80);
        grad.addColorStop(0, 'rgba(0, 229, 255, 0.1)');
        grad.addColorStop(0.5, 'rgba(124, 79, 255, 0.05)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 80, 0, Math.PI * 2);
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
        className="fixed inset-0 w-full h-full object-cover"
      />

      {/* Aurora overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[300px] bg-gradient-to-r from-primary-cyan/15 via-primary-purple/10 to-accent-pink/10 rounded-full blur-[80px] animate-aurora" />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[350px] bg-gradient-to-r from-accent-pink/10 via-primary-cyan/8 to-accent-yellow/10 rounded-full blur-[100px] animate-aurora" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-1/3 w-[550px] h-[300px] bg-gradient-to-r from-primary-purple/12 via-accent-teal/8 to-primary-cyan/10 rounded-full blur-[90px] animate-aurora" style={{ animationDelay: '4s' }} />
      </div>

      {/* Circuit board pattern overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-circuit"
        style={{ backgroundSize: '60px 60px' }}
      />

      {/* Soft noise texture */}
      <div className="fixed inset-0 pointer-events-none z-0 noise-overlay" />
    </>
  );
}
